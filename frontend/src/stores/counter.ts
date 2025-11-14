import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { jwtDecode } from "jwt-decode";

interface DecodedToken {
  id: number;
  username: string;
  exp?: number;
  iat?: number;
}

export const useAuthStore = defineStore("auth", () => {
  const userInfo = ref<DecodedToken | null>(null);
  const token = ref<string | null>(localStorage.getItem("token"));

  if (token.value) {
    try {
      const decoded = jwtDecode<DecodedToken>(token.value);
      userInfo.value = { id: decoded.id, username: decoded.username };
    } catch (err) {
      console.log(err);
      localStorage.removeItem("token");
      token.value = null;
    }
  }

  const setToken = (newToken: string) => {
    token.value = newToken;
    localStorage.setItem("token", newToken);

    try {
      const decoded = jwtDecode<DecodedToken>(newToken);
      userInfo.value = { id: decoded.id, username: decoded.username };
    } catch (err) {
      console.error("Ошибка при декодировании токена:", err);
      userInfo.value = null;
    }
  };

  const logout = () => {
    token.value = null;
    userInfo.value = null;
    localStorage.removeItem("token");
  };

  const isAuthenticated = computed(() => !!token.value && !!userInfo.value);

  const isTokenExpired = computed(() => {
    if (!token.value) return true;
    try {
      const decoded = jwtDecode<DecodedToken>(token.value);
      if (!decoded.exp) return false;
      return Date.now() >= decoded.exp * 1000;
    } catch {
      return true;
    }
  });

  return {
    token,
    userInfo,
    isAuthenticated,
    isTokenExpired,
    setToken,
    logout,
  };
});
