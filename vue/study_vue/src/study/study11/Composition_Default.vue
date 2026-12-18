<script setup lang="ts">
import { auth } from "./auth";
</script>
<template>
    <h1>컴포지션 API</h1>

    <section>
        <h3>로그인 상태</h3>
        <p>{{ auth.loggedIn ? "로그인됨" : "로그아웃" }}</p>
        <button @click="auth.loggedIn = !auth.loggedIn">로그인 / 로그아웃</button>
    </section>

    <section>
        <h3>메뉴</h3>
        <RouterLink to="/study11/composition/list">목록</RouterLink> |
        <RouterLink to="/study11/composition/list?page=3">목록 3페이지</RouterLink> |
        <!-- 로그인 안 하면 가드가 막는다 -->
        <RouterLink to="/study11/composition/mypage">마이페이지</RouterLink> |
        <RouterLink to="/study11/composition/item/7">7번 글</RouterLink> |
        <!-- 숫자만 받는 파라미터라 404 -->
        <RouterLink to="/study11/composition/item/abc">abc번 글</RouterLink> |
        <RouterLink to="/study11/composition/nothing">없는 주소</RouterLink>
    </section>

    <section>
        <RouterView />
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
