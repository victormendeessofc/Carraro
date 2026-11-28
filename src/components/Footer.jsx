import { MessageCircle, Instagram, Phone, MapPin } from 'lucide-react'
import { business, whatsappUrl } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contato" className="border-t border-white/8 bg-graphite-950 pt-20">
      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <span className="font-display text-2xl tracking-tight text-cobalt-400">
              CARRARO
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist-400">
              Estética automotiva de alto padrão em Belo Horizonte. Película, PPF,
              polimento, vitrificação e higienização interna.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-mist-100">Contato</h3>
            <ul className="mt-4 space-y-3 text-sm text-mist-400">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-1.5 inline-flex items-center gap-2 py-1.5 transition-colors hover:text-cobalt-300"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${business.phoneE164}`}
                  className="-my-1.5 inline-flex items-center gap-2 py-1.5 transition-colors hover:text-cobalt-300"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-my-1.5 inline-flex items-center gap-2 py-1.5 transition-colors hover:text-cobalt-300"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.75} />
                  {business.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-mist-100">Endereço</h3>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex gap-2 text-sm text-mist-400 transition-colors hover:text-cobalt-300"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>
                {business.address.street}
                <br />
                {business.address.neighborhood}, {business.address.city}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/8 pt-6 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {business.name}. Todos os direitos reservados.</p>
          <p>Belo Horizonte, MG</p>
        </div>
      </div>
    </footer>
  )
}
