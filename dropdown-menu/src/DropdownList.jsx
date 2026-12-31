import DropdownItem from './DropdownItem.jsx'

export default function DropdownList({ items, onSelectItem }) {
  return (
    <ul className="dropdown-list">
      {items.map(item => (
        <DropdownItem key={item.id} item={item} onSelectItem={onSelectItem} />
      ))}
    </ul>
  )
}
