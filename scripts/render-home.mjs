// Optional artwork export. The normal Vercel build uses the finished WebPs directly.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const fromRoot = path => fileURLToPath(new URL('../' + path, import.meta.url));
const masters = fromRoot('sources/home');
const output = fromRoot('public/assets/home-r54');
const scratch = mkdtempSync(join(tmpdir(), 'memento-art-'));
const run = (binary, args) => execFileSync(binary, args, {stdio:['ignore','ignore','pipe']});
mkdirSync(output, {recursive:true});

function render(svg, slug, size, light) {
  const temp = join(scratch,'art.svg');
  if (light) {
    svg = svg.replace(/<g id="inquadratura"[\s\S]*?<\/g>\s*<\/g>/,'')
      .replace(/<image id="scultura"[^>]+\/>/,'').replace('style="mix-blend-mode:screen"','');
  }
  writeFileSync(temp,svg);
  const png = join(scratch,'art.png');
  run('inkscape',[temp,'--export-area-page','--export-width='+size,'--export-filename='+png]);
  run('magick',[png,'-strip','-quality',light?'86':'90','-define','webp:method=6','-define','webp:use-sharp-yuv=true',join(output,slug+'.webp')]);
  if (!light && size===1760) {
    run('magick',[png,'-resize','768x384','-strip','-quality','87','-define','webp:method=6',join(output,slug+'-768.webp')]);
  }
}
try {
  copyFileSync(join(masters,'ossidiana.jpg'),join(scratch,'ossidiana.jpg'));
  for(const name of readdirSync(masters).filter(f=>f.endsWith('.svg')).sort()) {
    const slug = name.slice(0,-4), wide = readFileSync(join(masters,name),'utf8');
    // Reframe the environment and sculpture independently. The emblem always keeps its proportions.
    const portrait = wide.replace('width="1760" height="880" viewBox="0 0 600 300"','width="768" height="960" viewBox="0 0 240 300"')
      .replace('id="inquadratura" transform="translate(0 0)"','id="inquadratura" transform="translate(240 -90) rotate(90) scale(.8)"')
      .replace('translate(300 114) scale(.97)','translate(120 125) scale(.94)');
    render(wide,slug,1760,false);
    render(portrait,slug+'-portrait',768,false);
    render(wide,slug+'-light',880,true);
    render(portrait,slug+'-portrait-light',480,true);
  }
} finally {
  rmSync(scratch,{recursive:true,force:true});
}
