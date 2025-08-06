import axios from "axios";

const API_URL = "http://109.73.206.144:6969/api";
const API_KEY = "E6kUTYrYwZq2tN4QEtyzsbEBk3ie";

export const fetchData = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(`${API_URL}/${endpoint}`, {
      params: {
        key: API_KEY,
        limit: 500,
        ...params,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Ошибка при получении данных:", error);
    return [];
  }
};
