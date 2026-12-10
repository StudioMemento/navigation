"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface GlassEffectProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  href?: string;
  target?: string;
  filterId?: string;
  appearance?: "demo" | "navigation";
  label?: string;
  shape?: string;
  current?: React.AriaAttributes["aria-current"];
}

export interface DockIcon {
  src: string;
  normalMap?: string;
  alt: string;
  href?: string;
  current?: React.AriaAttributes["aria-current"];
  onClick?: () => void;
}

export function GlassEffect({
  children, className, style, href, target = "_blank", filterId = "glass-distortion",
  appearance = "demo", label, current, shape
}: GlassEffectProps) {
  const tile = appearance === "navigation";
  const glassStyle = {
    "--glass-lens": `url("#${filterId}")`,
    "--glass-shape": shape && `url("${shape}")`,
    ...style
  } as React.CSSProperties;
  const content = tile ? (
    <span className={cn("lg-symbol", className)} data-optics={filterId} style={glassStyle} aria-hidden="true">
      <span className="lg-refraction" />
      {children}
      <span className="lg-highlight" />
    </span>
  ) : (
    <span
      className={cn("lg-surface", "relative flex overflow-hidden font-semibold text-black transition-all duration-700", className)}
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

export function GlassFilter({ id = "glass-distortion", normalMap }: { id?: string; normalMap?: string }) {
  return (
    <svg className="lg-definitions" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id={id} x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox"
                primitiveUnits={normalMap ? "objectBoundingBox" : "userSpaceOnUse"} colorInterpolationFilters="sRGB">
          {normalMap ? <>
            <feImage href={normalMap} x="0" y="0" width="1" height="1"
                     preserveAspectRatio="none" result="edgeNormals" />
            <feDisplacementMap in="SourceGraphic" in2="edgeNormals" scale="0.42"
                               xChannelSelector="R" yChannelSelector="G" result="transmission" />
            <feColorMatrix in="edgeNormals" type="matrix" result="glassHeight"
                           values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" />
            <feSpecularLighting in="glassHeight" surfaceScale="0.11" specularConstant="0.52"
                                specularExponent="25" lightingColor="white" result="reflection">
              <feDistantLight azimuth="225" elevation="43" />
            </feSpecularLighting>
            <feComposite in="transmission" in2="reflection" operator="arithmetic" k2="1" k3="0.54" />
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
      <nav className="mm-dock" aria-label="Navigazione principale"
           style={{ "--glass-amber": `url("#${filterId}-amber")` } as React.CSSProperties}>
        <svg className="lg-definitions" width="0" height="0" aria-hidden="true" focusable="false">
          <defs><filter id={`${filterId}-amber`} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues=".18 .76 1 1 1" />
              <feFuncG type="table" tableValues=".035 .17 .32 .48 .78" />
              <feFuncB type="table" tableValues=".01 .055 .12 .31 .58" />
            </feComponentTransfer>
          </filter></defs>
        </svg>
        {icons.map((icon, index) => {
          const id = `${filterId}-${index}`;
          return <React.Fragment key={icon.href ?? icon.src}>
            <GlassFilter id={id} normalMap={icon.normalMap} />
            <GlassEffect href={icon.href} target="_self" label={icon.alt} shape={icon.src}
                         current={icon.current} appearance="navigation" filterId={id}>
              <img className="lg-facets" src={icon.src} alt="" width="48" height="48" draggable={false} />
            </GlassEffect>
          </React.Fragment>;
        })}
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
