const icons = {
  left:'m14 5-7 7 7 7', right:'m10 5 7 7-7 7', open:'M7 17 17 7M8 7h9v9', expand:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5',
  link:'m10 14 4-4m-5 2-2 2a3.5 3.5 0 0 0 5 5l3-3a3.5 3.5 0 0 0 0-5m0 1 2-2a3.5 3.5 0 0 0-5-5l-3 3a3.5 3.5 0 0 0 0 5',
  close:'M6 6l12 12M18 6 6 18', play:'m9 6 10 6-10 6Z', cube:'m12 2.5 8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4Zm0 9.6 8.5-4.7M12 12.1 3.5 7.4M12 12.1v9.4',
};
export const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
