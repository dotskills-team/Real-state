const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);
export const ChevronDown = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2}><path d="m6 9 6 6 6-6" /></svg>
);
export const Heart = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M12 20.5s-7.5-4.6-9.4-9.4C1.4 7.9 3.3 5 6.3 5c2 0 3.5 1.1 5.7 3.3C14.2 6.1 15.7 5 17.7 5c3 0 4.9 2.9 3.7 6.1-1.9 4.8-9.4 9.4-9.4 9.4z" /></svg>
);
export const Play = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.5-6.5a1 1 0 0 0 0-1.7L9.5 4.6A1 1 0 0 0 8 5.5z" /></svg>
);
export const Instagram = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);
export const Youtube = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none" /></svg>
);
