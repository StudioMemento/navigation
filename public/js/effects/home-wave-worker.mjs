import {waveEngine} from './home-wave-engine.mjs';

let engine;
self.onmessage=({data})=>{
  if(data.kind==='init'){
    engine=waveEngine(data.canvas,data.atlas,data.wall);
    if(!engine){self.postMessage('fallback');return;}
    engine.size(data.size);
    self.postMessage('ready');
  } else {
    engine?.[data.kind]?.(data.value);
  }
};
