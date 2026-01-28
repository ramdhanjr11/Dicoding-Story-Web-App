import CONFIG from "../config";

const ENDPOINTS = {
  register: `${CONFIG.BASE_URL}/register`,
  login: `${CONFIG.BASE_URL}/login`,
  stories: `${CONFIG.BASE_URL}/stories`,
  subscribe: `${CONFIG.BASE_URL}/notifications/subscribe`,
};

export default ENDPOINTS;
