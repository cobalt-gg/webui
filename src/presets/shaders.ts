/**
 * Cobalt Grain Gradient presets.
 * Built on @paper-design/shaders-react GrainGradient with shape="wave".
 * Colors come from brand.cobalt / @cobalt/ui tokens — do not invent replacements.
 */

export type GrainGradientShape =
  | "wave"
  | "dots"
  | "truchet"
  | "corners"
  | "ripple"
  | "blob"
  | "sphere";

export type ShaderMask =
  | "none"
  | "fade-bottom"
  | "fade-top"
  | "fade-edges"
  | "vignette"
  | "horizon"
  | "spotlight";

export interface CobaltShaderConfig {
  colors: string[];
  colorBack: string;
  shape: GrainGradientShape;
  speed: number;
  scale: number;
  rotation: number;
  softness: number;
  intensity: number;
  noise: number;
  offsetX: number;
  offsetY: number;
  /** CSS opacity of the shader layer (0–1) */
  opacity: number;
  mask: ShaderMask;
  /** Frame used when speed is 0 (static fallback) */
  frame: number;
}

export type CobaltShaderPresetId =
  | "signature"
  | "ambient"
  | "hero"
  | "horizon"
  | "spotlight"
  | "monochrome"
  | "light"
  | "static";

export interface CobaltShaderPreset {
  id: CobaltShaderPresetId;
  name: string;
  description: string;
  config: CobaltShaderConfig;
}

/** Official cobalt brand hues used in atmospheric ribbons. */
export const COBALT_SHADER_COLORS = {
  cobalt500: "#3b4275",
  cobalt400: "#5a63a0",
  cobalt300: "#8b93c9",
  graphiteBg: "#0e0e0d",
  graphiteSurface: "#141413",
  graphiteElevated: "#1a1a18",
  graphiteControl: "#21211f",
  sunken: "#080807",
  text: "#f5f5f2",
  muted: "#8f8f88",
  lightBg: "#f5f5f2",
  lightSurface: "#ffffff",
} as const;

const baseWave: Pick<
  CobaltShaderConfig,
  "shape" | "softness" | "intensity" | "noise" | "offsetX" | "offsetY" | "frame"
> = {
  shape: "wave",
  softness: 0.72,
  intensity: 0.35,
  noise: 0.22,
  offsetX: 0,
  offsetY: 0,
  frame: 4200,
};

export const SHADER_PRESETS: Record<CobaltShaderPresetId, CobaltShaderPreset> = {
  signature: {
    id: "signature",
    name: "Signature",
    description: "Primary cobalt wave — atmospheric ribbon for brand moments.",
    config: {
      ...baseWave,
      colors: ["#262b52", "#3b4275", "#5a63a0", "#8b93c9", "#3b4275"],
      colorBack: "#0e0e0d",
      speed: 0.35,
      scale: 1.15,
      rotation: 0,
      opacity: 0.9,
      mask: "fade-edges",
      softness: 0.78,
      intensity: 0.32,
      noise: 0.2,
    },
  },
  ambient: {
    id: "ambient",
    name: "Ambient",
    description: "Extremely subtle background movement for long-form pages.",
    config: {
      ...baseWave,
      colors: ["#141413", "#1a1a18", "#262b52", "#3b4275"],
      colorBack: "#0e0e0d",
      speed: 0.12,
      scale: 1.4,
      rotation: 8,
      opacity: 0.35,
      mask: "vignette",
      softness: 0.9,
      intensity: 0.18,
      noise: 0.14,
    },
  },
  hero: {
    id: "hero",
    name: "Hero",
    description: "Large waves behind product demonstrations and key art.",
    config: {
      ...baseWave,
      colors: ["#1a1a18", "#3b4275", "#5a63a0", "#8b93c9", "#5a63a0"],
      colorBack: "#080807",
      speed: 0.42,
      scale: 0.95,
      rotation: -6,
      opacity: 1,
      mask: "fade-bottom",
      softness: 0.7,
      intensity: 0.4,
      noise: 0.24,
      offsetY: 0.08,
    },
  },
  horizon: {
    id: "horizon",
    name: "Horizon",
    description: "Waves concentrated near the bottom of a section.",
    config: {
      ...baseWave,
      colors: ["#0e0e0d", "#262b52", "#3b4275", "#5a63a0"],
      colorBack: "#0e0e0d",
      speed: 0.28,
      scale: 1.6,
      rotation: 0,
      opacity: 0.85,
      mask: "horizon",
      softness: 0.82,
      intensity: 0.28,
      noise: 0.18,
      offsetY: 0.35,
    },
  },
  spotlight: {
    id: "spotlight",
    name: "Spotlight",
    description: "Localized color behind a product or illustration.",
    config: {
      ...baseWave,
      colors: ["#3b4275", "#5a63a0", "#8b93c9"],
      colorBack: "#0e0e0d",
      speed: 0.3,
      scale: 0.7,
      rotation: 25,
      opacity: 0.75,
      mask: "spotlight",
      softness: 0.85,
      intensity: 0.25,
      noise: 0.16,
      offsetY: -0.1,
    },
  },
  monochrome: {
    id: "monochrome",
    name: "Monochrome",
    description: "Neutral grayscale waves for restrained editorial surfaces.",
    config: {
      ...baseWave,
      colors: ["#141413", "#1a1a18", "#21211f", "#292927", "#1a1a18"],
      colorBack: "#0e0e0d",
      speed: 0.2,
      scale: 1.25,
      rotation: 0,
      opacity: 0.7,
      mask: "fade-edges",
      softness: 0.75,
      intensity: 0.3,
      noise: 0.28,
    },
  },
  light: {
    id: "light",
    name: "Light",
    description: "Light-mode-compatible atmospheric ribbon.",
    config: {
      ...baseWave,
      colors: ["#d8dcec", "#b4bdd9", "#8b93c9", "#5a63a0", "#cfd3e4"],
      colorBack: "#f5f5f2",
      speed: 0.28,
      scale: 1.2,
      rotation: 0,
      opacity: 0.55,
      mask: "fade-edges",
      softness: 0.88,
      intensity: 0.22,
      noise: 0.12,
    },
  },
  static: {
    id: "static",
    name: "Static",
    description: "Non-animated fallback for reduced motion and low power.",
    config: {
      ...baseWave,
      colors: ["#262b52", "#3b4275", "#5a63a0", "#8b93c9"],
      colorBack: "#0e0e0d",
      speed: 0,
      scale: 1.1,
      rotation: 0,
      opacity: 0.85,
      mask: "fade-edges",
      softness: 0.8,
      intensity: 0.3,
      noise: 0.2,
      frame: 6800,
    },
  },
};

export const SHADER_PRESET_LIST = Object.values(SHADER_PRESETS);

export function getShaderPreset(id: CobaltShaderPresetId): CobaltShaderPreset {
  return SHADER_PRESETS[id];
}

export function serializeShaderConfig(config: CobaltShaderConfig): string {
  return JSON.stringify(config, null, 2);
}

export function shaderConfigToJsx(config: CobaltShaderConfig, preset?: CobaltShaderPresetId): string {
  const lines = [
    `<GrainGradientBackground`,
    preset ? `  preset="${preset}"` : null,
    `  colors={${JSON.stringify(config.colors)}}`,
    `  colorBack="${config.colorBack}"`,
    `  shape="${config.shape}"`,
    `  speed={${config.speed}}`,
    `  scale={${config.scale}}`,
    `  rotation={${config.rotation}}`,
    `  softness={${config.softness}}`,
    `  intensity={${config.intensity}}`,
    `  noise={${config.noise}}`,
    `  offsetX={${config.offsetX}}`,
    `  offsetY={${config.offsetY}}`,
    `  opacity={${config.opacity}}`,
    `  mask="${config.mask}"`,
    config.speed === 0 ? `  frame={${config.frame}}` : null,
    `/>`,
  ].filter(Boolean);
  return lines.join("\n");
}
