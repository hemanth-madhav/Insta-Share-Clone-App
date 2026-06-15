import Cookies from 'js-cookie';

let inMemoryToken = undefined;

export const getJwtToken = () => {
  try {
    const cookieToken = Cookies.get('jwt_token');
    if (cookieToken) return cookieToken;
  } catch (error) {
    console.warn('Cookies access blocked by sandbox:', error);
  }

  try {
    const lStorageToken = localStorage.getItem('jwt_token');
    if (lStorageToken) return lStorageToken;
  } catch (error) {
    console.warn('localStorage access blocked by sandbox:', error);
  }

  return inMemoryToken;
};

export const setJwtToken = (token) => {
  inMemoryToken = token;

  try {
    // Set in Cookies with secure and sameSite: None to work inside cross-site iFrames
    Cookies.set('jwt_token', token, { expires: 30, secure: true, sameSite: 'None' });
  } catch (error) {
    console.warn('Failed to set cookie prefix:', error);
  }

  try {
    localStorage.setItem('jwt_token', token);
  } catch (error) {
    console.warn('Failed to set localStorage item:', error);
  }
};

export const removeJwtToken = () => {
  inMemoryToken = undefined;

  try {
    Cookies.remove('jwt_token', { secure: true, sameSite: 'None' });
    Cookies.remove('jwt_token');
  } catch (error) {
    console.warn('Failed to remove cookie prefix:', error);
  }

  try {
    localStorage.removeItem('jwt_token');
  } catch (error) {
    console.warn('Failed to remove localStorage item:', error);
  }
};

