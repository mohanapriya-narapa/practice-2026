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

export async function searchCities(query) {
  // Simulate the time a server would take to respond.
  await new Promise(resolve => setTimeout(resolve, 500))
  return cities.filter(city => city.toLowerCase().startsWith(query)).slice(0, 5)
}
