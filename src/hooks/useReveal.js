import { useEffect, useRef, useState } from 'react'

// Marca o elemento como visível uma única vez, quando ele entra na tela.
export default function useReveal(margin = '0px 0px -12% 0px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: margin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView, margin])

  return [ref, inView]
}
