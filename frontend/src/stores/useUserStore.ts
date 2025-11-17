import { getAuthUser } from "@/api/user.api";
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  const getUserProfile = async () => {
    const data = await getAuthUser();
    return data;
  };

  return { getUserProfile };
});
