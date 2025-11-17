import { defineStore } from "pinia";
import { Api } from "@/api/api";

export interface User {
  id: number;
  username: string;
  avatar: string;
  about: string;
}

export const useUserStore = defineStore("user", () => {
  const getInfo = async () => {
    const { data } = await Api.get<{ data: User }>("/about");
    return data.data;
  };

  return { getInfo };
});
