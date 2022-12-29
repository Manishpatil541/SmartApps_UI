import axios from "axios";

export const url = "http://" + window.location.hostname === ":8003/";
console.log(url);

// "http://" + window.location.hostname + ":8000" + '/'

const defaultOptions = {
  baseURL: url,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

const instance = axios.create(defaultOptions);

instance.interceptors.request.use(function (config) {
  const token = localStorage.getItem("access");
  config.headers.Authorization = token ? `JWT ${token}` : "";
  return config;
});

export default instance;
