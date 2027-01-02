# City Search Autocomplete

Type `san` to see matching cities. On a cache miss, the app waits for a 300 ms pause, then calls a mock API. Clear the field and type `san` again to see the cached results immediately. The cache lives in memory for as long as the widget is mounted. Choosing a city fills the input and closes the list.
Clearing the input hides the list. A query with zero matches shows **No results found**.

```bash
npm ci
npm run dev
```

`App` supplies the city array. `Autocomplete` owns `query` and `open`
and calculates the case-insensitive prefix matches from `query`.
`SearchInput` displays the current text and calls `onChange` when you type.
`SearchResultList` displays the matches and calls `onSelect` with the chosen city.
