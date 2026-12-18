import { computed, ref } from "vue";
import { defineStore } from "pinia";

// 셋업 스토어: ref = state, computed = getters, function = actions (컴포지션 API와 닮은 모양)
export const useAuthStore = defineStore("auth", () => {
  const user = ref<string | null>(null);
  const isLoggedIn = computed(() => user.value !== null);

  function login(name: string) {
    user.value = name;
  }

  function logout() {
    user.value = null;
  }

  return { user, isLoggedIn, login, logout };
});
