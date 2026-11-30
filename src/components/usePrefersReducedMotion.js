'use client';

// Full motion is the requested site experience on phones and computers.
// A constant keeps the server render and first client render identical.
export default function usePrefersReducedMotion() {
  return false;
}
