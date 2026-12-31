'use client'
import { useEffect } from 'react'

// Todo lo que lleva data-ap aparece de a poco al entrar en pantalla (estilos en globals.css).
// Se marca con un atributo y no con una clase para que React no lo pise al volver a dibujar.
export default function Aparecer() {
  useEffect(() => {
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        e.target.setAttribute('data-visto', '')
        io.unobserve(e.target)
      }
    }, { threshold: 0.08 })
    const mirar = (raiz: ParentNode) => raiz.querySelectorAll('[data-ap]:not([data-visto])').forEach((el) => io.observe(el))
    mirar(document)
    const mo = new MutationObserver((cambios) => {
      for (const c of cambios) c.addedNodes.forEach((n) => {
        if (!(n instanceof Element)) return
        if (n.matches('[data-ap]:not([data-visto])')) io.observe(n)
        mirar(n)
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
  return null
}
