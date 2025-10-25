import axios, { AxiosHeaders } from "axios";
import { API_URL } from "./constants.ts";
import type { Store } from "@reduxjs/toolkit";
import type { RootState } from "./app/store.ts";

const apiUrl = axios.create({
  baseURL: API_URL,
});

export const addInterceptors = (store: Store<RootState>) => {
  apiUrl.interceptors.request.use((config) => {
    const token = store.getState().users.user?.token;
    const headers = config.headers as AxiosHeaders;
    headers.set("Authorization", token);
    return config;
  });
};

export default apiUrl;
