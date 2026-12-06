import { sources } from './studio-texture-sources.mjs';

// Native files retain the original compressed bytes including color and alpha metadata.
// A room or shell image is identified by its unchanged GLB index.
export function nativeSurface(kind, index) {
  const entry = sources[kind]?.[index];
  if (!entry) return null;
  const [filename, width, height] = entry;
  let pending;
  return { width, height, read() {
    if (!pending) pending = fetch(new URL(filename, import.meta.url), {priority:'low'}).then(response => {
      if (!response.ok) throw Error(`Texture ${response.status}`);
      return response.blob();
    }).catch(error => { pending = null; throw error; });
    return pending;
  } };
}

// run() is first called during a real frame. Serial work released to separate tasks
// leaves the first frame and input scheduling ahead of the refinements.
export function surfacePriority(materials) {
  if (materials.some(name => /tappeti/i.test(name))) return 3;
  if (materials.some(name => name.trim().toLowerCase().endsWith('| pen'))) return 2;
  if (materials.some(name => /furnishings|floor|gr[eè]s|paviment/i.test(name))) return 1;
  return 0;
}

export function surfaceQueue() {
  const queue = [];
  let running = false, started = false, closed = false, timer = 0;
  function next(delay=32) {
    if (closed || !started || running || !queue.length) return;
    running = true;
    timer = setTimeout(async () => {
      const task = queue.shift();
      try { await task.work(); }
      catch (error) {
        if (++task.attempts <= 2 && !closed) queue.push(task);
        else if (!closed) console.warn('Texture studio', error);
      } finally { running = false; next(); }
    }, delay);
  }
  return {
    add(work) {
      const task={work, attempts:0, priority:0};
      queue.push(task); next();
      return priority => {
        if (priority<=task.priority) return;
        task.priority=priority;
        queue.sort((a,b)=>b.priority-a.priority);
      };
    },
    start() { if (!started) { started = true; next(100); } },
    stop() { closed = true; clearTimeout(timer); queue.length = 0; }
  };
}
