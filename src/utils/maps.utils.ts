/**
 * Generates a Google Maps URL for the given address
 * @param address - The address to search for
 * @returns Google Maps URL
 */
export const getGoogleMapsUrl = (address: string): string => {
  const encodedAddress = encodeURIComponent(address.trim());
  return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
};

/**
 * Opens Google Maps with the given address in a new tab
 * @param address - The address to search for
 */
export const openInGoogleMaps = (address: string): void => {
  const url = getGoogleMapsUrl(address);
  window.open(url, '_blank', 'noopener,noreferrer');
};