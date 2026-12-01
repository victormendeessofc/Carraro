import { MessageCircle, Instagram, Phone, MapPin } from 'lucide-react'
import { business, whatsappUrl } from '../data/content'
import Logo from './Logo'

const linkClass =
  '-my-1.5 inline-flex min-h-[44px] items-center gap-2 transition-colors duration-200 hover:text-brand-300'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-graphite-950 pb-28 pt-20 lg:pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo withTagline className="text-[2rem]" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist-300">
              Estética automotiva de alto padrão em Belo Horizonte. Película, PPF,
              polimento, vitrificação e higienização interna.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-mist-50">Contato</h3>
            <ul className="mt-4 space-y-2 text-sm text-mist-300">
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:+${business.phoneE164}`} className={linkClass}>
                  <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Instagram className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  {business.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-mist-50">Endereço</h3>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex gap-2 text-sm leading-relaxed text-mist-300 transition-colors duration-200 hover:text-brand-300"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>
                {business.address.street}
                <br />
                {business.address.neighborhood}, {business.address.city}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-xs text-mist-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. Todos os direitos reservados.
          </p>
          <p>Belo Horizonte, MG</p>
        </div>
        {/* Crédito exigido pela licença CC BY 4.0 do modelo 3D do hero. */}
        <p className="mt-4 text-xs text-mist-500">
          Modelo 3D do início: “Mclaren P1” por{' '}
          <a
            href="https://sketchfab.com/3d-models/mclaren-p1-wwwvecarzcom-adae2edc721e4ce7b31c1d06a581e30a"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-mist-300"
          >
            vecarz (www.vecarz.com)
          </a>
          , licença{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-mist-300"
          >
            CC BY 4.0
          </a>
          , com cores e materiais ajustados.
        </p>
      </div>
    </footer>
  )
}
