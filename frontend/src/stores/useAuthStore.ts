import { ref, computed, type Ref } from "vue";
import { defineStore } from "pinia";
import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser } from "@/api/auth.api";

export interface DecodedToken {
  id: number;
  username: string;
}

export const useAuthStore = defineStore("auth", () => {
  const userInfo = ref<DecodedToken | null>(null);
  const token = ref<string | null>(localStorage.getItem("token"));

  const decodeToken = (token: string): DecodedToken | null => {
    try {
      const decoded = jwtDecode<DecodedToken>(token);
      return { id: decoded.id, username: decoded.username };
    } catch (err) {
      console.error("Ошибка при декодировании токена:", err);
      logout();
      return null;
    }
  };

  if (token.value) {
    userInfo.value = decodeToken(token.value);
  }

  const setToken = (newToken: string) => {
    const decodedToken = decodeToken(newToken);

    if (!decodedToken) return;

    userInfo.value = decodedToken;
    token.value = newToken;
    localStorage.setItem("token", newToken);
  };

  const logout = () => {
    token.value = null;
    userInfo.value = null;
    localStorage.removeItem("token");
  };

  const isAuthenticated = computed(() => !!token.value && !!userInfo.value);

  const login = async (username: string, password: string) => {
    const data = await loginUser(username, password);

    setToken(data.token);
  };

  const register = async (username: string, password: string) => {
    const data = await registerUser(username, password);
    return data;
  };

  return {
    token,
    userInfo,
    isAuthenticated,
    setToken,
    logout,
    login,
    register,
  };
});
