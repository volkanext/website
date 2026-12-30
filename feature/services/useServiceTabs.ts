'use client'

import { type KeyboardEvent, useEffect, useState } from 'react'
import { services } from '@/data/services'

function slugFromHash() {
  return window.location.hash.replace(/^#serv-/, '')
}

export function useServiceTabs() {
  const [active, setActive] = useState(services[0].id)

  useEffect(() => {
    function sync() {
      const slug = slugFromHash()
      if (services.some((service) => service.id === slug)) setActive(slug)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  function select(index: number) {
    setActive(services[index].id)
    window.history.replaceState(null, '', `#serv-${services[index].id}`)
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = services.length - 1
    let next: number | null = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
      next = (index + 1) % services.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index - 1 + services.length) % services.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    select(next)
    document.getElementById(`tab-${services[next].id}`)?.focus()
  }

  return { active, select, onTabKeyDown }
}
