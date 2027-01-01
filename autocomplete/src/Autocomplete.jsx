import { useState } from 'react'
import SearchInput from './SearchInput.jsx'
import SearchResultList from './SearchResultList.jsx'

export default function Autocomplete({ cities }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  function findResults(text) {
    const prefix = text.trim().toLowerCase()
    return cities.filter(city => city.toLowerCase().startsWith(prefix))
  }

  function handleQueryChange(text) {
    setQuery(text)
    setOpen(text.trim() !== '')
  }

  function handleSelect(city) {
    setQuery(city)
    setOpen(false)
  }

  const results = findResults(query)

  return (
    <div className="autocomplete">
      <SearchInput value={query} onChange={handleQueryChange} />
      {open && <SearchResultList results={results} onSelect={handleSelect} />}
    </div>
  )
}
