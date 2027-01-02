import { useEffect, useRef, useState } from 'react'
import { searchCities } from './cityApi.js'

const idle = { status: 'idle', results: [], source: null }

export default function useAutocomplete() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState(idle)
  const [retryCount, setRetryCount] = useState(0)
  const cache = useRef(new Map())
  const requestId = useRef(0)

  useEffect(() => {
    if (!open) return

    const key = query.trim().toLowerCase()
    if (cache.current.has(key)) {
      setSearch({ status: 'success', results: cache.current.get(key), source: 'cache' })
      return
    }

    const id = ++requestId.current
    const timer = setTimeout(async () => {
      if (id !== requestId.current) return
      setSearch({ ...idle, status: 'loading' })

      try {
        const results = await searchCities(key)
        if (id !== requestId.current) return

        cache.current.set(key, results)
        setSearch({ status: 'success', results, source: 'api' })
      } catch {
        if (id === requestId.current) setSearch({ ...idle, status: 'error' })
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      requestId.current += 1
    }
  }, [query, open, retryCount])

  function handleQueryChange(text) {
    requestId.current += 1
    setQuery(text)
    setOpen(text.trim() !== '')
    setSearch(idle)
  }

  function handleSelect(city) {
    requestId.current += 1
    setQuery(city)
    setOpen(false)
  }

  function retry() {
    setSearch(idle)
    setRetryCount(count => count + 1)
  }

  return { query, open, ...search, handleQueryChange, handleSelect, retry }
}
