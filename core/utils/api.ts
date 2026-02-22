import axios from "axios";
// import Config from "react-native-config";

export const api = axios.create({
  baseURL: "https://dev.back.dhp.auto-hq.com",
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);
