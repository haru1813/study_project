<script lang="ts">
import { defineComponent } from "vue";
import { mapActions, mapState } from "pinia";
import { useAuthStore } from "./stores/auth";
import OptionsProductList from "./Options_ProductList.vue";
import OptionsCart from "./Options_Cart.vue";

export default defineComponent({
  name: "OptionsDefault",
  components: { OptionsProductList, OptionsCart },
  computed: {
    // state, getters → computed에 펼친다
    ...mapState(useAuthStore, ["user", "isLoggedIn"]),
  },
  methods: {
    // actions → methods에 펼친다
    ...mapActions(useAuthStore, ["login", "logout"]),
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <section>
        <h3>로그인 (셋업 스토어)</h3>
        <p v-if="isLoggedIn">{{ user }}님 로그인</p>
        <p v-else>로그아웃</p>
        <button @click="login('하루')">하루로 로그인</button>
        <button @click="logout">로그아웃</button>
    </section>

    <section>
        <h3>장바구니 (옵션 스토어)</h3>
        <!-- 형제 컴포넌트끼리 props / emit 없이 같은 데이터를 쓴다 -->
        <OptionsProductList />
        <OptionsCart />
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
