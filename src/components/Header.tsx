import { langs, pagePath, rememberLang, rootFrom, singlePage, type Dict, type Lang } from '../i18n/dict'

export function Logo() {
  return (
    <span className="logo">
      <span lang="ar" dir="rtl">البركة</span>
      <b>El Baraka</b>
    </span>
  )
}

export function Header({ t, lang, onLang }: { t: Dict; lang: Lang; onLang: (l: Lang) => void }) {
  return (
    <header className="header" id="top">
      <a href="#top" className="home"><Logo /></a>
      <nav>
        <a href="#voitures">{t.nav.fleet}</a>
        <a href="#escapades">{t.nav.road}</a>
        <a href="#conduire">{t.nav.tips}</a>
      </nav>
      <div className="langs" role="group" aria-label={t.nav.lang}>
        {langs.map((l) => singlePage
          ? <button key={l} type="button" lang={l} aria-pressed={l === lang} onClick={() => onLang(l)}>{l.toUpperCase()}</button>
          : <a key={l} href={rootFrom(lang) + pagePath[l]} lang={l} hrefLang={l} aria-current={l === lang ? 'page' : undefined} onClick={() => rememberLang(l)}>{l.toUpperCase()}</a>)}
      </div>
      <a href="#reserver" className="btn small">{t.nav.book}</a>
    </header>
  )
}
