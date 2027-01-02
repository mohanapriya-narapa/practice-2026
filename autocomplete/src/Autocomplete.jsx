import SearchInput from './SearchInput.jsx'
import SearchResultList from './SearchResultList.jsx'
import useAutocomplete from './useAutocomplete.js'

export default function Autocomplete() {
  const {
    query, open, status, results, source, handleQueryChange, handleSelect, retry,
  } = useAutocomplete()

  return (
    <div className="autocomplete">
      <SearchInput value={query} onChange={handleQueryChange} />

      {open && status === 'loading' && <p role="status">Loading suggestions…</p>}

      {open && status === 'error' && (
        <div>
          <p role="alert">Could not load suggestions.</p>
          <button type="button" onClick={retry}>Retry</button>
        </div>
      )}

      {open && status === 'success' && (
        <>
          <p className="search-source">{source === 'cache' ? 'From cache' : 'From mock API'}</p>
          <SearchResultList results={results} onSelect={handleSelect} />
        </>
      )}
    </div>
  )
}
