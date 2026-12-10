"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { lensNormalMap } from "./liquid-lens";

export interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
  filterId?: string;
  appearance?: "demo" | "navigation";
  label?: string;
  current?: React.AriaAttributes["aria-current"];
}

export interface DockIcon {
  src: string;
  alt: string;
  href?: string;
  current?: React.AriaAttributes["aria-current"];
  onClick?: () => void;
}

export function GlassEffect({
  children, className, style, href, target = "_blank", filterId = "glass-distortion",
  appearance = "demo", label, current
}: GlassEffectProps) {
  const tile = appearance === "navigation";
  const glassStyle = {
    "--glass-lens": `url("#${filterId}")`,
    ...style
  } as React.CSSProperties;
  const content = (
    <span
      className={cn("lg-surface", tile ? "lg-tile" : "relative flex overflow-hidden font-semibold text-black transition-all duration-700", className)}
      style={glassStyle}
    >
      <span className="lg-fluid" aria-hidden="true" />
      <span className="lg-wash" aria-hidden="true" />
      <span className="lg-rim" aria-hidden="true" />
      <span className="lg-content">{children}</span>
    </span>
  );
  if (!href) return content;
  return (
    <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}
       className={tile ? "mm-link" : "block"} aria-label={label} aria-current={current} title={label}>
      {content}
    </a>
  );
}

export function GlassFilter({ id = "glass-distortion", beveled = false }: { id?: string; beveled?: boolean }) {
  return (
    <svg className="lg-definitions" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id={id} x="0%" y="0%" width="100%" height="100%"
                filterUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          {beveled ? <>
            <feImage href={lensNormalMap} x="0" y="0" width="100%" height="100%"
                     preserveAspectRatio="none" result="edgeNormals" />
            <feDisplacementMap in="SourceGraphic" in2="edgeNormals" scale="10" xChannelSelector="R" yChannelSelector="G" />
          </> : <>
            <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves="1" seed="17" result="turbulence" />
            <feComponentTransfer in="turbulence" result="mapped">
              <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
              <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
              <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
            </feComponentTransfer>
            <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
            <feSpecularLighting in="softMap" surfaceScale="5" specularConstant="1" specularExponent="100"
                                lightingColor="white" result="specLight">
              <fePointLight x="-200" y="-200" z="300" />
            </feSpecularLighting>
            <feComposite in="softMap" in2="mapped" operator="arithmetic" k1="0" k2=".95" k3=".05" k4="0" result="surface" />
            <feComposite in="surface" in2="specLight" operator="arithmetic" k1="0" k2="1" k3=".1" k4="0" result="litImage" />
            <feDisplacementMap in="SourceGraphic" in2="litImage" scale="200" xChannelSelector="R" yChannelSelector="G" />
          </>}
        </filter>
      </defs>
    </svg>
  );
}

interface GlassDockProps {
  icons: DockIcon[];
  href?: string;
  appearance?: "demo" | "navigation";
  filterId?: string;
}

export function GlassDock({ icons, href, appearance = "demo", filterId = "glass-distortion" }: GlassDockProps) {
  if (appearance === "navigation") {
    return (
      <nav className="mm-dock" aria-label="Navigazione principale">
        <GlassFilter id={filterId} beveled />
        {icons.map(icon => (
          <GlassEffect key={icon.href} href={icon.href} target="_self" label={icon.alt}
                       current={icon.current} appearance="navigation" filterId={filterId}>
            <img className="mm-ink-icon" src={icon.src} alt="" fetchPriority="low" width="34" height="34" draggable={false} />
          </GlassEffect>
        ))}
      </nav>
    );
  }
  const individual = icons.some(icon => icon.onClick || icon.href);
  return (
    <GlassEffect href={individual ? undefined : href} filterId={filterId} className="rounded-3xl p-3 hover:p-4 hover:rounded-4xl">
      <span className="flex items-center justify-center gap-2 overflow-hidden rounded-3xl px-0.5">
        {icons.map(icon => {
          const image = <img src={icon.src} alt={icon.alt} className="lg-demo-icon h-16 w-16 transition-transform duration-700 hover:scale-110" />;
          if (icon.href) return <a key={icon.alt} href={icon.href} onClick={icon.onClick}>{image}</a>;
          if (icon.onClick) return <button key={icon.alt} type="button" onClick={icon.onClick}>{image}</button>;
          return <React.Fragment key={icon.alt}>{image}</React.Fragment>;
        })}
      </span>
    </GlassEffect>
  );
}

export function GlassButton({ children, href, filterId }: { children: React.ReactNode; href?: string; filterId?: string }) {
  return (
    <GlassEffect href={href} filterId={filterId} className="rounded-3xl px-10 py-6 hover:rounded-4xl hover:px-11 hover:py-7">
      <span className="block transition-transform duration-700 hover:scale-95">{children}</span>
    </GlassEffect>
  );
}

const demoApps = ["Claude", "Finder", "ChatGPT", "Maps", "Safari", "Steam"];
const author = "https://x.com/notsurajgaud";

export function Component({ icons, backgroundImage }: { icons?: DockIcon[]; backgroundImage?: string } = {}) {
  const filterId = `glass-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const lake = new URL("../../examples/liquid-glass/assets/alpine-lake.webp", import.meta.url).href;
  const applications = icons ?? demoApps.map(alt => ({
    alt, src: new URL(`../../examples/liquid-glass/assets/${alt.toLowerCase()}.webp`, import.meta.url).href
  }));
  return (
    <div className="lg-demo relative flex min-h-screen w-full items-center justify-center overflow-hidden font-light"
         style={{ backgroundImage: `url("${backgroundImage ?? lake}")` }}>
      <GlassFilter id={filterId} />
      <div className="relative flex w-full flex-col items-center justify-center gap-6">
        <GlassDock icons={applications} href={author} filterId={filterId} />
        <GlassButton href={author} filterId={filterId}>
          <span className="flex items-center gap-2 text-xl text-white">How can I help you today? <ArrowUpRight size={18} aria-hidden="true" /></span>
        </GlassButton>
      </div>
    </div>
  );
}

export default Component;
