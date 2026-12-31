import { contact } from '../config'
import type { Dict } from '../i18n/dict'
import { MedinaNight } from '../scenes/MedinaNight'

export function Footer({ t }: { t: Dict }) {
  const { whatsapp, phone, email, address, instagram } = contact
  return (
    <footer className="footer">
      <MedinaNight />
      <div className="footer-main">
        <div className="footer-contact">
          <h2>{t.footer.title}</h2>
          {phone && <a className="footer-phone" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>}
          <div className="actions">
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} className="btn honey" target="_blank" rel="noreferrer">{t.booking.whatsapp}</a>}
            <a href="#reserver" className="btn outline">{t.nav.book}</a>
          </div>
        </div>
        <ul className="footer-links">
          <li><a href="#voitures">{t.nav.fleet}</a></li>
          <li><a href="#escapades">{t.nav.road}</a></li>
          <li><a href="#conduire">{t.nav.tips}</a></li>
          <li><a href="#lieu">{t.location.title}</a></li>
        </ul>
        <ul className="footer-links">
          {instagram && <li><a href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noreferrer">Instagram @{instagram}</a></li>}
          {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
          <li>{address || t.location.area}</li>
        </ul>
      </div>
      <div className="footer-sign">
        <p className="footer-name"><span>El Baraka</span> <span lang="ar" dir="rtl">البركة</span></p>
        <div>
          <p>{t.footer.line}</p>
          <a href="#top">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  )
}
