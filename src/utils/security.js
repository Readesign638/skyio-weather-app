// src/utils/security.js

/**
 * Sets a secure cookie with strict protection flags
 * @param {string} name - Cookie key
 * @param {string} value - Cookie value
 * @param {number} days - Days until expiration
 */
export const setSecureCookie = (name, value, days = 7) => {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  
  // Strict security flags for modern browsers
  const expires = `expires=${date.toUTCString()}`;
  const secureFlag = window.location.protocol === 'https:' ? 'Secure;' : '';
  const sameSiteFlag = 'SameSite=Strict;';
  const pathFlag = 'path=/;';

  document.cookie = `${name}=${encodeURIComponent(value)};${expires};${pathFlag}${secureFlag}${sameSiteFlag}`;
};

/**
 * Retrieves a cookie safely
 */
export const getSecureCookie = (name) => {
  const nameEQ = `${name}=`;
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i].trim();
    if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
  }
  return null;
};