import Autocomplete from './Autocomplete.jsx'

const cities = [
  'Austin',
  'Chicago',
  'Dallas',
  'Houston',
  'San Diego',
  'San Francisco',
  'San Jose',
  'Seattle',
]

export default function App() {
  return (
    <main>
      <h1>City Search</h1>
      <Autocomplete cities={cities} />
    </main>
  )
}
