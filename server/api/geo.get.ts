import { defineEventHandler, getHeader } from 'h3';

export default defineEventHandler((event) => {
  const countryHeader =
    getHeader(event, 'cf-ipcountry') ||
    getHeader(event, 'x-vercel-ip-country') ||
    getHeader(event, 'cloudfront-viewer-country') ||
    getHeader(event, 'x-nf-country') ||
    getHeader(event, 'x-country-code') ||
    getHeader(event, 'x-geo-country') ||
    '';

  const normalized = countryHeader.trim().toUpperCase();

  if (normalized && normalized !== 'XX' && normalized !== 'T1' && normalized.length === 2) {
    return {
      country: normalized,
      isColombia: normalized === 'CO',
      source: 'edge-header'
    };
  }

  return {
    country: 'UNKNOWN',
    isColombia: null,
    source: 'fallback'
  };
});
