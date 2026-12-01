// Logotipo provisório: "Carraro" em Audiowide, a fonte livre mais próxima do letreiro
// da fachada (letras largas e arredondadas, azul-ciano). Quando o cliente mandar o
// vetor (SVG), trocar o <span> abaixo por <img src="/logo.svg" alt="Carraro Centro Automotivo">.
export default function Logo({ className = '', withTagline = false }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="font-wordmark text-brand-500">Carraro</span>
      {withTagline && (
        <span className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-mist-300">
          Centro Automotivo
        </span>
      )}
    </span>
  )
}
