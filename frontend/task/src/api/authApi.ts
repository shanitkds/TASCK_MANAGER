import api from "./api";

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface User {
  id: number;
  email: string;
}

export const authApi = {
  async login(credentials: AuthCredentials): Promise<User> {
    const response = await api.post<User>("/account/login/", credentials);
    return response.data;
  },

  async logout(): Promise<void> {
    await api.post("/account/logout/");
  },

  async signup(credentials: AuthCredentials): Promise<User> {
    const response = await api.post<User>("/account/signup/", credentials);
    return response.data;
  },
};

export default authApi;
