import { useState } from 'react'
import DropdownTrigger from './DropdownTrigger.jsx'
import DropdownList from './DropdownList.jsx'

export default function Dropdown({ items, onSelect }) {
  const [open, setOpen] = useState(false)

  function handleClick() {
    setOpen(previousOpen => !previousOpen)
  }

  function handleSelectItem(id) {
    setOpen(false)
    onSelect(id)
  }

  return (
    <div className="dropdown">
      <DropdownTrigger open={open} onClick={handleClick} />
      {open && <DropdownList items={items} onSelectItem={handleSelectItem} />}
    </div>
  )
}
