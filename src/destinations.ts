/** The destination and contact details come from the assigned Google Maps listing. */
export const MAP = 'https://maps.app.goo.gl/PdNqwoFQoWpJTK5YA';
export const OFFICIAL = 'https://www.stateplaza.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_listing';
export const ADDRESS = '2117 E St NW, Washington, DC 20037';
function directions(mode: 'driving' | 'transit' | 'walking') {
  const params = new URLSearchParams({ api: '1', destination: ADDRESS, travelmode: mode });
  return `https://www.google.com/maps/dir/?${params}`;
}
export const DIRECTIONS = {
  driving: directions('driving'),
  transit: directions('transit'),
  walking: directions('walking'),
} as const;
