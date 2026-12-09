// Filenames identify the same photograph across the art-directed exports.
export function photoURL(name, crop = 'desktop') {
  if (name.startsWith('home-')) return `/assets/home/${crop}/${name.slice(5)}.webp?v=67-cinema-glifi`;
  const updated = name.startsWith('step-') || (name.startsWith('case-') && name !== 'case-auren-after');
  const revision = updated ? 76 : (crop === 'icons' || name.startsWith('domain-') ? 75 : 74);
  return `/levelup/assets/${crop}/${name}.webp?v=${revision}`;
}
const phone = '(max-width:767px)';
export const homePortraitMedia = '(max-aspect-ratio:25/27)';

export function campaignPicture(name, imageAttributes, deferred = false, pictureClass = 'campaign-photo') {
  const attr = deferred ? 'data-srcset' : 'srcset';
  const home = name?.startsWith('home-');
  const source = (crop, media) => `<source data-crop="${crop}" media="${media}"${name ? ` ${attr}="${photoURL(name,crop)}"` : ''}>`;
  const small = name?.startsWith('case-') ? `${phone}, (max-width:1023px) and (orientation:portrait)` : phone;
  const tablet = home ? source('tablet', `(min-width:600px) and ${homePortraitMedia}`) : '';
  const fallback = name ? ` ${deferred ? 'data-src' : 'src'}="${photoURL(name)}"` : '';
  return `<picture class="${pictureClass}">${tablet}${source('mobile',home ? homePortraitMedia : small)}<img${fallback} ${imageAttributes}></picture>`;
}

