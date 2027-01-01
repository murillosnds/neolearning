'use strict';

const IC={
  x:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  guide:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="3" width="15" height="18" rx="2.5"/><path d="M9.5 8h6M9.5 12h6M9.5 16h3.5"/><path d="M5 7h-1.6M5 12h-1.6M5 17h-1.6"/></svg>',
  lock:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
  trail:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M4.5 19c4.5 0 3-6 7.5-6s3 6 7.5 6" stroke-dasharray="0.5 4"/><circle cx="4.5" cy="19" r="2" fill="currentColor" stroke="none"/><circle cx="12" cy="13" r="2" fill="currentColor" stroke="none"/><circle cx="19.5" cy="19" r="2" fill="currentColor" stroke="none"/><path d="M12 4v3.5M9.5 6l2.5 2 2.5-2"/></svg>',
  quest:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
  shop:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 8h13l-1.1 12h-10.8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
  user:'<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.4-3.8 4.6-5.3 7.5-5.3s6.1 1.5 7.5 5.3"/></svg>'
};

function starSVG(fill,size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><path d="M50 10 L61 38 L92 38 L67 57 L76 88 L50 70 L24 88 L33 57 L8 38 L39 38 Z" fill="${fill}" stroke="${fill}" stroke-width="9" stroke-linejoin="round"/></svg>`
}
