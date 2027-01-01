import { useId } from 'react'

export default function SearchInput({ value, onChange }) {
  const id = useId()

  return (
    <>
      <label htmlFor={id}>Search for a city</label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </>
  )
}
