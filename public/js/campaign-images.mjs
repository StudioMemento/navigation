export const campaignSizes = '(max-width:767px) 80vw, (max-width:1279px) 70vw, (min-width:1600px) and (min-aspect-ratio:21/10) 40vw, 60vw';

export function campaignSources(master, width) {
  const base = master.slice(0, -4);
  return `${base}-480.webp 480w, ${base}-960.webp 960w, ${master} ${width}w`;
}
