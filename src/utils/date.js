// Parse YYYY-MM-DD without timezone drift and format the same on server and client.
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export function formatDate(iso) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
