import { contact } from '../config'
import type { Dict } from '../i18n/dict'
import { Logo } from './Header'

export function Footer({ t }: { t: Dict }) {
  const { whatsapp, phone, email, address, instagram } = contact
  return (
    <footer>
      <Logo />
      <p>{address || t.footer.line}</p>
      <div>
        {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>}
        {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>}
        {instagram && <a href={`https://www.instagram.com/${instagram}/`} target="_blank" rel="noreferrer">Instagram @{instagram}</a>}
        {email && <a href={`mailto:${email}`}>{email}</a>}
        <a href="#top">{t.footer.top}</a>
      </div>
    </footer>
  )
}
