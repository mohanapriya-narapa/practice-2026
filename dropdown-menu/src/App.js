import { useState } from 'react'
import Dropdown from './Dropdown.jsx'

const items = [
  { id: 'rename', label: 'Rename' },
  { id: 'duplicate', label: 'Duplicate' },
  { id: 'archive', label: 'Archive' },
]

export default function App() {
  const [selectedId, setSelectedId] = useState(null)
  const selectedItem = items.find(item => item.id === selectedId)

  return (
    <main>
      <h1>Dropdown Menu</h1>
      <Dropdown items={items} onSelect={setSelectedId} />
      <p aria-live="polite">
        {selectedItem && <>You selected {selectedItem.label}.</>}
      </p>
    </main>
  )
}
