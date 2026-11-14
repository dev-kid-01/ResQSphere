import axios from "axios";

const AUTH_BASE_URL = "http://localhost:8080/api/auth";

export const loginUser = async (email, password) => {
  const response = await axios.post(`${AUTH_BASE_URL}/login`, { email, password });
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await axios.post(`${AUTH_BASE_URL}/register`, userData);
  return response.data;
};

export const getCurrentUser = async (token) => {
  const response = await axios.get(`${AUTH_BASE_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const logoutUser = async (token) => {
  try {
    if (token) {
      await axios.post(
        `${AUTH_BASE_URL}/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }
  } catch (err) {
    console.error("Logout error:", err);
  }
};
