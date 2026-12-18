<script setup lang="ts">
import { useAuthStore } from "./stores/auth";
import CompositionProductList from "./Composition_ProductList.vue";
import CompositionCart from "./Composition_Cart.vue";

// 스토어를 통째로 받아서 auth.user 처럼 쓴다
const auth = useAuthStore();
</script>
<template>
    <h1>컴포지션 API</h1>

    <section>
        <h3>로그인 (셋업 스토어)</h3>
        <p v-if="auth.isLoggedIn">{{ auth.user }}님 로그인</p>
        <p v-else>로그아웃</p>
        <button @click="auth.login('루비')">루비로 로그인</button>
        <button @click="auth.logout">로그아웃</button>
    </section>

    <section>
        <h3>장바구니 (옵션 스토어)</h3>
        <!-- 형제 컴포넌트끼리 props / emit 없이 같은 데이터를 쓴다 -->
        <CompositionProductList />
        <CompositionCart />
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
