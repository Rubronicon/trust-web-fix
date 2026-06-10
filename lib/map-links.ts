export function openStreetMapSearchUrl(location: string, country: string): string {
  const query = encodeURIComponent(`${location}, ${country}`);
  return `https://www.openstreetmap.org/search?query=${query}`;
}
