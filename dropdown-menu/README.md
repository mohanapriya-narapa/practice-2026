# Dropdown Menu

Open Actions and choose Rename, Duplicate, or Archive. The menu closes and App displays the chosen label.

```bash
npm ci
npm run dev
```

`App` owns the selected ID and sends `items` and `onSelect` to `Dropdown`.
`Dropdown` owns the open state. `DropdownTrigger` toggles it, and
`DropdownList` renders one `DropdownItem` per option. A selection calls
the parent handler, which closes the menu and sends the ID back to `App`.
