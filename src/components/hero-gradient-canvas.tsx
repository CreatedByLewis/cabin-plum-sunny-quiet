import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

/**
 * The moving mesh gradient behind the hero (ShaderGradient). The settings are Lewis's own,
 * tuned in the ShaderGradient editor. Loaded lazily by HeroGradient: it is WebGL, client only.
 */
export default function HeroGradientCanvas({ animate }: { animate: boolean }) {
  return (
    <ShaderGradientCanvas
      style={{ position: "absolute", inset: 0 }}
      pixelDensity={1}
      fov={45}
      pointerEvents="none"
    >
      <ShaderGradient
        type="waterPlane"
        animate={animate ? "on" : "off"}
        uTime={0}
        uSpeed={0.1}
        uStrength={4}
        uDensity={1.3}
        uFrequency={5.5}
        uAmplitude={1}
        positionX={-1.4}
        positionY={0}
        positionZ={0}
        rotationX={0}
        rotationY={10}
        rotationZ={50}
        color1="#b100ab"
        color2="#fd6eff"
        color3="#c780d9"
        reflection={0.2}
        wireframe={false}
        shader="defaults"
        cAzimuthAngle={180}
        cPolarAngle={90}
        cDistance={1.8}
        cameraZoom={1}
        lightType="3d"
        brightness={0.7}
        envPreset="dawn"
        grain="on"
      />
    </ShaderGradientCanvas>
  );
}
