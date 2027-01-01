export default function SearchResultList({ results, onSelect }) {
  if (results.length === 0) {
    return <p className="search-results empty-result" role="status">No results found</p>
  }

  return (
    <ul className="search-results" aria-label="Matching cities">
      {results.map(city => (
        <li key={city}>
          <button type="button" onClick={() => onSelect(city)}>
            {city}
          </button>
        </li>
      ))}
    </ul>
  )
}
