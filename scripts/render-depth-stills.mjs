// Optional authoring step. The four exported WebPs ship with the project.
import {execFileSync} from 'node:child_process';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {wallExtent} from '../public/js/effects/depth-geometry.mjs';
import {staticDepth} from '../templates/navigation.mjs';

const dir=await mkdtemp(join(tmpdir(),'memento-depth-'));
try {
  for(const [name,w,h,gutter] of [['phone',390,844,39],['tablet',1024,840,154],['desktop',1440,900,288],['wide',2100,900,630]]) {
    const svg=join(dir,name+'.svg'),png=join(dir,name+'.png');
    const target=fileURLToPath(new URL('../public/navigation/depth-'+name+'.webp',import.meta.url));
    await writeFile(svg,staticDepth(w,h,gutter));
    const density=name==='phone'?2:name==='tablet'?1.5:1.35;
    execFileSync('inkscape',[svg,'--export-width='+String(Math.round(wallExtent(w,gutter)*2*density)),'--export-filename='+png],{stdio:['ignore','ignore','pipe']});
    execFileSync('magick',[png,'-strip','-define','webp:lossless=true','-define','webp:method=6',target]);
  }
}finally{await rm(dir,{recursive:true,force:true});}
