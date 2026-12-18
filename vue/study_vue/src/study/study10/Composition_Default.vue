<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";

const route = useRoute(); // 현재 주소 정보 (= $route)
const router = useRouter(); // 이동 도구 (= $router)

function goUser(id: number) {
  router.push({ name: "composition-user", params: { id } });
}

function goBack() {
  router.back();
}
</script>
<template>
    <h1>컴포지션 API</h1>

    <section>
        <h3>현재 주소 (useRoute)</h3>
        <p>{{ route.path }}</p>
    </section>

    <section>
        <h3>RouterLink로 이동</h3>
        <!-- 문자열 경로 -->
        <RouterLink to="/study10/composition/user/1">하루 (문자열)</RouterLink> |
        <!-- 이름 + params 객체: 경로가 바뀌어도 이름은 그대로 -->
        <RouterLink :to="{ name: 'composition-user', params: { id: 2 } }">루비 (이름)</RouterLink> |
        <RouterLink to="/study10/composition/user/99">없는 회원</RouterLink>
    </section>

    <section>
        <h3>코드로 이동 (useRouter)</h3>
        <button @click="goUser(1)">하루</button>
        <button @click="goUser(2)">루비</button>
        <button @click="goBack">뒤로</button>
    </section>

    <section>
        <h3>중첩 라우트 자리</h3>
        <!-- user/:id 자식이 여기에 그려진다 -->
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
