import { Api } from "./api";

export const loginUser = async (username: string, password: string) => {
  const { data } = await Api.post<{ token: string }>("/login", {
    username,
    password,
  });
  return data;
};

export const registerUser = async (username: string, password: string) => {
  const { data } = await Api.post<{ message: string }>("/register", {
    username,
    password,
  });
  return data;
};
