export default function DropdownItem({ item, onSelectItem }) {
  return (
    <li>
      <button type="button" onClick={() => onSelectItem(item.id)}>
        {item.label}
      </button>
    </li>
  )
}
