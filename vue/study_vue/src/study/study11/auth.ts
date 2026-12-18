import { reactive } from "vue";

// 로그인 상태 (Pinia 배우기 전 임시 공용 상태)
export const auth = reactive({ loggedIn: false });
