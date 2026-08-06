import { ui, type Lang } from './ui';

const CV_BASENAME = 'CV-Mickel_Arroz';

export function getLang(): Lang {
  return document.documentElement.dataset.lang === 'en' ? 'en' : 'es';
}

export function applyAttrTranslations(lang: Lang): void {
  const dict = ui[lang];

  document.querySelectorAll<HTMLElement>('[data-i18n-title-key]').forEach((el) => {
    const value = dict[el.dataset.i18nTitleKey ?? ''];
    if (value) el.setAttribute('title', value);
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria-key]').forEach((el) => {
    const value = dict[el.dataset.i18nAriaKey ?? ''];
    if (value) el.setAttribute('aria-label', value);
  });

  document
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-ph-key]')
    .forEach((el) => {
      const value = dict[el.dataset.i18nPhKey ?? ''];
      if (value) el.setAttribute('placeholder', value);
    });

  document
    .querySelectorAll<HTMLAnchorElement>('[data-cv-download]')
    .forEach((el) => {
      el.setAttribute('href', `/${CV_BASENAME}_${lang}.pdf`);
      el.setAttribute('download', `${CV_BASENAME}_${lang}.pdf`);
    });
}

export function cvHref(lang: Lang): string {
  return `/${CV_BASENAME}_${lang}.pdf`;
}

export function applyLang(lang: Lang): void {
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang;
  try {
    localStorage.setItem('lang', lang);
  } catch {}
  applyAttrTranslations(lang);
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function initLang(): void {
  const run = () => applyAttrTranslations(getLang());
  if (document.readyState !== 'loading') run();
  else document.addEventListener('DOMContentLoaded', run);
}
