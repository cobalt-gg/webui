import { useMemo, useState, type ReactNode } from "react";
import { Button, CopyButton, Switch } from "./actions";
import { Input, Select, Slider } from "./inputs";
import { Stack, Inline, Grid } from "./layout";
import { GrainGradientBackground } from "./brand";
import {
  SHADER_PRESET_LIST,
  SHADER_PRESETS,
  serializeShaderConfig,
  shaderConfigToJsx,
  type CobaltShaderConfig,
  type CobaltShaderPresetId,
  type GrainGradientShape,
  type ShaderMask,
} from "../presets/shaders";
import { cx } from "../lib/utils";

const SHAPES: GrainGradientShape[] = ["wave", "dots", "truchet", "corners", "ripple", "blob", "sphere"];
const MASKS: ShaderMask[] = ["none", "fade-bottom", "fade-top", "fade-edges", "vignette", "horizon", "spotlight"];

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="ui-shader-field">
      <span className="ui-shader-field-label">{label}</span>
      {children}
    </label>
  );
}

export interface ShaderPlaygroundProps {
  className?: string;
  defaultPreset?: CobaltShaderPresetId;
}

/** Interactive Grain Gradient authoring surface with preview, reset, and copy. */
export function ShaderPlayground({ className, defaultPreset = "signature" }: ShaderPlaygroundProps) {
  const [presetId, setPresetId] = useState<CobaltShaderPresetId>(defaultPreset);
  const [config, setConfig] = useState<CobaltShaderConfig>(() => ({ ...SHADER_PRESETS[defaultPreset].config }));
  const [paused, setPaused] = useState(false);

  const patch = (partial: Partial<CobaltShaderConfig>) => setConfig((c) => ({ ...c, ...partial }));

  const colorSlots = useMemo(() => {
    const colors = [...config.colors];
    while (colors.length < 5) colors.push(colors[colors.length - 1] ?? "#3b4275");
    return colors.slice(0, 5);
  }, [config.colors]);

  const applyPreset = (id: CobaltShaderPresetId) => {
    setPresetId(id);
    setConfig({ ...SHADER_PRESETS[id].config });
  };

  const reset = () => applyPreset(presetId);
  const jsx = shaderConfigToJsx(config, presetId);
  const json = serializeShaderConfig(config);

  return (
    <div className={cx("ui-shader-playground", className)}>
      <div className="ui-shader-playground-preview">
        <GrainGradientBackground
          {...config}
          speed={paused ? 0 : config.speed}
          static={paused || config.speed === 0}
          className="ui-shader-playground-canvas"
          style={{ minHeight: 360 }}
        />
        <div className="ui-shader-playground-preview-meta">
          <span className="ui-mono">{SHADER_PRESETS[presetId].name}</span>
          <Inline gap={2}>
            <Switch label="Pause" checked={paused} onCheckedChange={setPaused} />
            <Button size="sm" variant="secondary" onClick={reset}>Reset</Button>
          </Inline>
        </div>
      </div>

      <div className="ui-shader-playground-controls">
        <Stack gap={4}>
          <div>
            <p className="ui-eyebrow">Presets</p>
            <div className="ui-shader-presets">
              {SHADER_PRESET_LIST.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={cx("ui-shader-preset", presetId === p.id && "is-active")}
                  onClick={() => applyPreset(p.id)}
                >
                  <strong>{p.name}</strong>
                  <span>{p.description}</span>
                </button>
              ))}
            </div>
          </div>

          <Grid columns={2} gap={3} minItemWidth="140px">
            <Field label="Background">
              <Input type="color" value={config.colorBack} onChange={(e) => patch({ colorBack: e.target.value })} aria-label="Background color" />
            </Field>
            {colorSlots.map((c, i) => (
              <Field key={i} label={`Color ${i + 1}`}>
                <Input
                  type="color"
                  value={c}
                  onChange={(e) => {
                    const next = [...colorSlots];
                    next[i] = e.target.value;
                    patch({ colors: next });
                  }}
                  aria-label={`Gradient color ${i + 1}`}
                />
              </Field>
            ))}
          </Grid>

          <Field label="Shape">
            <Select
              aria-label="Shape"
              value={config.shape}
              onValueChange={(v) => patch({ shape: v as GrainGradientShape })}
              options={SHAPES.map((s) => ({ value: s, label: s }))}
            />
          </Field>
          <Field label="Mask">
            <Select
              aria-label="Mask"
              value={config.mask}
              onValueChange={(v) => patch({ mask: v as ShaderMask })}
              options={MASKS.map((m) => ({ value: m, label: m }))}
            />
          </Field>

          <Slider label="Speed" min={0} max={2} step={0.01} value={config.speed} onValueChange={(n) => patch({ speed: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Scale" min={0.2} max={3} step={0.01} value={config.scale} onValueChange={(n) => patch({ scale: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Rotation" min={-180} max={180} step={1} value={config.rotation} onValueChange={(n) => patch({ rotation: n })} showValue />
          <Slider label="Softness" min={0} max={1} step={0.01} value={config.softness} onValueChange={(n) => patch({ softness: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Intensity" min={0} max={1} step={0.01} value={config.intensity} onValueChange={(n) => patch({ intensity: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Noise" min={0} max={1} step={0.01} value={config.noise} onValueChange={(n) => patch({ noise: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Offset X" min={-1} max={1} step={0.01} value={config.offsetX} onValueChange={(n) => patch({ offsetX: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Offset Y" min={-1} max={1} step={0.01} value={config.offsetY} onValueChange={(n) => patch({ offsetY: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Opacity" min={0} max={1} step={0.01} value={config.opacity} onValueChange={(n) => patch({ opacity: n })} showValue formatValue={(n) => n.toFixed(2)} />
          <Slider label="Frame" min={0} max={20000} step={50} value={config.frame} onValueChange={(n) => patch({ frame: n })} showValue />

          <Inline gap={2} wrap>
            <CopyButton value={jsx} label="Copy JSX" />
            <CopyButton value={json} label="Copy JSON" />
          </Inline>
        </Stack>
      </div>
    </div>
  );
}
