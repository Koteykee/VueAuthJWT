import { Api } from "./api";

export interface User {
  id: number;
  username: string;
  avatar: string;
  about: string;
}

export const getAuthUser = async () => {
  const { data } = await Api.get<{ data: User }>("/about");
  return data.data;
};
