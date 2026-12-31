export default function DropdownTrigger({ open, onClick }) {
  return (
    <button type="button" aria-expanded={open} onClick={onClick}>
      Actions <span aria-hidden="true">▾</span>
    </button>
  )
}
