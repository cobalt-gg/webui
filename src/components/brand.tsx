import {
  Component,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ErrorInfo,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { GrainGradient } from "@paper-design/shaders-react";
import { cx, useReducedMotion } from "../lib/utils";
import {
  SHADER_PRESETS,
  type CobaltShaderConfig,
  type CobaltShaderPresetId,
  type ShaderMask,
  type GrainGradientShape,
} from "../presets/shaders";

function canUseWebGL() {
  if (typeof document === "undefined") return false;
  // jsdom and similar test hosts don't implement canvas WebGL.
  if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) return false;
  if (typeof WebGLRenderingContext === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

class ShaderErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(_error: Error, _info: ErrorInfo) {
    /* WebGL unavailable (jsdom, blocked GPU, etc.) */
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/* ---------- Cobalt mark geometry (from brand.cobalt MARK_PATHS) ---------- */

const MARK_PATHS = [
  "M 34.4 628.0 L 222.4 628.0 L 461.0 337.0 L 303.0 337.0 A 63.4 63.4 0 0 0 254.0 360.2 Z",
  "M 294.4 628.0 L 446.4 628.0 L 708.8 308.0 L 586.8 308.0 A 63.4 63.4 0 0 0 537.7 331.2 Z",
  "M 518.4 628.0 L 634.4 628.0 L 811.5 412.0 L 725.5 412.0 A 63.4 63.4 0 0 0 676.5 435.2 Z",
  "M 437.0 300.0 L 506.8 214.8 A 29.6 29.6 0 0 1 529.7 204.0 L 593.0 204.0 C 682.0 204.0 648.1 48.2 920.0 40.0 C 918.1 78.0 874.3 217.1 776.0 337.0 L 776.0 226.0 L 644.0 226.0 A 97.2 97.2 0 0 0 568.8 261.6 L 550.0 284.5 A 42.3 42.3 0 0 1 517.3 300.0 Z",
];

export type CobaltLogoTone = "current" | "white" | "graphite" | "cobalt" | "cobalt-light";
export type CobaltLogoVariant = "mark" | "lockup" | "stacked";

const TONE_FILL: Record<CobaltLogoTone, string> = {
  current: "currentColor",
  white: "#ffffff",
  graphite: "#0e0e0d",
  cobalt: "#3b4275",
  "cobalt-light": "#8b93c9",
};

function MarkPaths({ fill }: { fill: string }) {
  return (
    <g fill={fill} transform="translate(-34.4 -40)">
      {MARK_PATHS.map((d) => (
        <path key={d.slice(0, 24)} d={d} />
      ))}
    </g>
  );
}

export interface CobaltLogoProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  variant?: CobaltLogoVariant;
  tone?: CobaltLogoTone;
  /** Height in px; width follows aspect */
  height?: number;
  title?: string;
  /** Product word for lockup/stacked (e.g. "Launcher") — Regular weight beside SemiBold cobalt */
  product?: string;
}

/** Official cobalt mark / lockup / stacked wordmark. Prefer this over ad-hoc SVGs. */
export const CobaltLogo = forwardRef<HTMLSpanElement, CobaltLogoProps>(function CobaltLogo(
  { variant = "lockup", tone = "current", height = 24, title = "cobalt", product, className, style, ...props },
  ref,
) {
  const fill = TONE_FILL[tone];
  const markH = variant === "stacked" ? height * 0.55 : height;
  const markW = markH * (887.6 / 590);

  return (
    <span
      ref={ref}
      className={cx("ui-cobalt-logo", `is-${variant}`, product && "has-product", className)}
      style={{ height, ["--ui-cobalt-logo-h" as string]: `${height}px`, fontSize: height, ...style }}
      role="img"
      aria-label={product ? `cobalt ${product}` : title}
      {...props}
    >
      {variant === "mark" ? (
        <svg viewBox="-1 -1 887.6 590" width={markW} height={markH} aria-hidden="true">
          <MarkPaths fill={fill} />
        </svg>
      ) : variant === "stacked" ? (
        <span className="ui-cobalt-logo-stack">
          <svg viewBox="-1 -1 887.6 590" width={markW} height={markH} aria-hidden="true">
            <MarkPaths fill={fill} />
          </svg>
          <span className="ui-cobalt-logo-word" style={{ color: fill === "currentColor" ? undefined : fill }}>
            cobalt{product ? <span className="ui-cobalt-logo-product"> {product}</span> : null}
          </span>
        </span>
      ) : (
        <span className="ui-cobalt-logo-lockup">
          <svg viewBox="-1 -1 887.6 590" width={markW} height={markH} aria-hidden="true">
            <MarkPaths fill={fill} />
          </svg>
          <span className="ui-cobalt-logo-word" style={{ color: fill === "currentColor" ? undefined : fill }}>
            cobalt{product ? <span className="ui-cobalt-logo-product"> {product}</span> : null}
          </span>
        </span>
      )}
    </span>
  );
});

export type CobaltProduct = "Launcher" | "ID" | "Stream" | "GameTools" | "Admin";

export interface ProductBrandProps extends Omit<CobaltLogoProps, "product" | "variant"> {
  product: CobaltProduct;
  variant?: CobaltLogoVariant;
}

export function ProductBrand({ product, variant = "lockup", ...props }: ProductBrandProps) {
  return <CobaltLogo product={product} variant={variant} title={`cobalt ${product}`} {...props} />;
}

/* ---------- Grain gradient background ---------- */

const MASK_STYLES: Record<ShaderMask, string> = {
  none: "none",
  "fade-bottom": "linear-gradient(to bottom, #000 0%, #000 55%, transparent 100%)",
  "fade-top": "linear-gradient(to top, #000 0%, #000 55%, transparent 100%)",
  "fade-edges":
    "radial-gradient(ellipse 85% 70% at 50% 45%, #000 0%, #000 40%, transparent 78%)",
  vignette: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 20%, transparent 72%)",
  horizon: "linear-gradient(to top, #000 0%, #000 28%, transparent 70%)",
  spotlight: "radial-gradient(ellipse 55% 50% at 50% 40%, #000 0%, transparent 68%)",
};

export interface GrainGradientBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  preset?: CobaltShaderPresetId;
  colors?: string[];
  colorBack?: string;
  shape?: GrainGradientShape;
  speed?: number;
  scale?: number;
  rotation?: number;
  softness?: number;
  intensity?: number;
  noise?: number;
  offsetX?: number;
  offsetY?: number;
  opacity?: number;
  mask?: ShaderMask;
  frame?: number;
  /** Force static (speed 0) regardless of preset */
  static?: boolean;
  /** Suspend animation when offscreen (default true) */
  pauseOffscreen?: boolean;
  /** Cap GPU work */
  maxPixelCount?: number;
  minPixelRatio?: number;
  children?: ReactNode;
}

function resolveConfig(props: GrainGradientBackgroundProps): CobaltShaderConfig {
  const base = props.preset
    ? { ...SHADER_PRESETS[props.preset].config }
    : { ...SHADER_PRESETS.signature.config };
  return {
    colors: props.colors ?? base.colors,
    colorBack: props.colorBack ?? base.colorBack,
    shape: props.shape ?? base.shape,
    speed: props.static ? 0 : (props.speed ?? base.speed),
    scale: props.scale ?? base.scale,
    rotation: props.rotation ?? base.rotation,
    softness: props.softness ?? base.softness,
    intensity: props.intensity ?? base.intensity,
    noise: props.noise ?? base.noise,
    offsetX: props.offsetX ?? base.offsetX,
    offsetY: props.offsetY ?? base.offsetY,
    opacity: props.opacity ?? base.opacity,
    mask: props.mask ?? base.mask,
    frame: props.frame ?? base.frame,
  };
}

/** Signature Cobalt GrainGradient wave. Use selectively behind heroes and brand moments. */
export const GrainGradientBackground = forwardRef<HTMLDivElement, GrainGradientBackgroundProps>(
  function GrainGradientBackground(
    {
      preset,
      colors,
      colorBack,
      shape,
      speed,
      scale,
      rotation,
      softness,
      intensity,
      noise,
      offsetX,
      offsetY,
      opacity,
      mask,
      frame,
      static: forceStatic,
      pauseOffscreen = true,
      maxPixelCount = 1_920_000,
      minPixelRatio = 1,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) {
    const reduced = useReducedMotion();
    const localRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(!pauseOffscreen);

    useEffect(() => {
      if (!pauseOffscreen) return;
      const el = localRef.current;
      if (!el || typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return;
      }
      const io = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        { rootMargin: "80px", threshold: 0.01 },
      );
      io.observe(el);
      return () => io.disconnect();
    }, [pauseOffscreen]);

    const config = useMemo(
      () =>
        resolveConfig({
          preset,
          colors,
          colorBack,
          shape,
          speed,
          scale,
          rotation,
          softness,
          intensity,
          noise,
          offsetX,
          offsetY,
          opacity,
          mask,
          frame,
          static: forceStatic,
        }),
      [
        preset,
        colors,
        colorBack,
        shape,
        speed,
        scale,
        rotation,
        softness,
        intensity,
        noise,
        offsetX,
        offsetY,
        opacity,
        mask,
        frame,
        forceStatic,
      ],
    );

    const animate = !reduced && !forceStatic && config.speed > 0 && visible;
    const effectiveSpeed = animate ? config.speed : 0;
    const maskImage = MASK_STYLES[config.mask];
    const webgl = canUseWebGL();

    const fallback = (
      <div
        className="ui-grain-bg-fallback"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 40%, ${config.colors[1] ?? config.colors[0]} 0%, ${config.colorBack} 70%)`,
          opacity: config.opacity,
        }}
      />
    );

    return (
      <div
        ref={(node) => {
          localRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cx("ui-grain-bg", className)}
        style={
          {
            "--ui-grain-opacity": config.opacity,
            ...style,
          } as CSSProperties
        }
        data-preset={preset}
        data-mask={config.mask}
        aria-hidden={children ? undefined : true}
        {...props}
      >
        <div
          className="ui-grain-bg-shader"
          style={{
            opacity: config.opacity,
            WebkitMaskImage: maskImage === "none" ? undefined : maskImage,
            maskImage: maskImage === "none" ? undefined : maskImage,
          }}
        >
          {webgl ? (
            <ShaderErrorBoundary fallback={fallback}>
              <GrainGradient
                width="100%"
                height="100%"
                colors={config.colors}
                colorBack={config.colorBack}
                shape={config.shape}
                speed={effectiveSpeed}
                scale={config.scale}
                rotation={config.rotation}
                softness={config.softness}
                intensity={config.intensity}
                noise={config.noise}
                offsetX={config.offsetX}
                offsetY={config.offsetY}
                frame={config.frame}
                fit="cover"
                maxPixelCount={maxPixelCount}
                minPixelRatio={minPixelRatio}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            </ShaderErrorBoundary>
          ) : (
            fallback
          )}
        </div>
        {children && <div className="ui-grain-bg-content">{children}</div>}
      </div>
    );
  },
);

/* ---------- Product window / device mockups ---------- */

export interface ProductWindowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  platform?: "macos" | "windows";
  toolbar?: ReactNode;
  children?: ReactNode;
}

/** Framed product screenshot chrome for marketing demos. */
export function ProductWindow({
  title,
  platform = "macos",
  toolbar,
  className,
  children,
  ...props
}: ProductWindowProps) {
  return (
    <div className={cx("ui-product-window", `is-${platform}`, className)} {...props}>
      <div className="ui-product-window-chrome">
        <div className="ui-product-window-traffic" aria-hidden="true">
          <span /><span /><span />
        </div>
        {title && <div className="ui-product-window-title">{title}</div>}
        {toolbar && <div className="ui-product-window-toolbar">{toolbar}</div>}
      </div>
      <div className="ui-product-window-body">{children}</div>
    </div>
  );
}

export interface DeviceMockupProps extends HTMLAttributes<HTMLDivElement> {
  device?: "desktop" | "laptop" | "phone";
  children?: ReactNode;
}

export function DeviceMockup({ device = "desktop", className, children, ...props }: DeviceMockupProps) {
  return (
    <div className={cx("ui-device", `is-${device}`, className)} {...props}>
      <div className="ui-device-bezel">
        <div className="ui-device-screen">{children}</div>
      </div>
      {device === "laptop" && <div className="ui-device-base" aria-hidden="true" />}
    </div>
  );
}

export interface ScreenshotFrameProps extends HTMLAttributes<HTMLElement> {
  src: string;
  alt: string;
  caption?: ReactNode;
  shadow?: boolean;
}

export function ScreenshotFrame({ src, alt, caption, shadow = true, className, ...props }: ScreenshotFrameProps) {
  return (
    <figure className={cx("ui-screenshot", shadow && "has-shadow", className)} {...(props as HTMLAttributes<HTMLElement>)}>
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export interface AsciiArtProps extends HTMLAttributes<HTMLPreElement> {
  art: string;
}

export function AsciiArt({ art, className, ...props }: AsciiArtProps) {
  return (
    <pre className={cx("ui-ascii", className)} aria-hidden="true" {...props}>
      {art}
    </pre>
  );
}

export interface SectionFadeProps extends HTMLAttributes<HTMLDivElement> {
  side?: "top" | "bottom" | "both";
}

/** Soft fade into page background for section transitions. */
export function SectionFade({ side = "bottom", className, ...props }: SectionFadeProps) {
  return <div className={cx("ui-section-fade", `is-${side}`, className)} aria-hidden="true" {...props} />;
}
