// Gestion CSRF
export const getCsrfToken = () => {
  const cookie = document.cookie.match(/XSRF-TOKEN=([^;]+)/);
  return cookie ? decodeURIComponent(cookie[1]) : '';
};

// Validation des réponses
export const validateResponse = (response) => {
  if (!response.data) {
    throw new Error('Réponse serveur invalide');
  }
  return response;
};

// Chiffrement côté client (exemple basique)
export const hashClientSide = (data) => {
  // En production, utiliser Web Crypto API ou librairie comme bcryptjs
  return btoa(encodeURIComponent(data));
};