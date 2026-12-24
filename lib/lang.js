export const setSiteLang = (l) => {
  try { localStorage.setItem("bgh_lang", l); } catch (e) {}
  window.dispatchEvent(new CustomEvent("bgh-lang", { detail: l }));
};
export const getSiteLang = () => { try { return localStorage.getItem("bgh_lang") || "en"; } catch (e) { return "en"; } };
