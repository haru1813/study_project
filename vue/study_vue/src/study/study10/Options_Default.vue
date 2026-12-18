<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsDefault",
  methods: {
    goUser(id: number) {
      // 코드로 이동: this.$router
      this.$router.push({ name: "options-user", params: { id } });
    },
    goBack() {
      this.$router.back();
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <section>
        <h3>현재 주소 ($route)</h3>
        <p>{{ $route.path }}</p>
    </section>

    <section>
        <h3>RouterLink로 이동</h3>
        <!-- 문자열 경로 -->
        <RouterLink to="/study10/options/user/1">하루 (문자열)</RouterLink> |
        <!-- 이름 + params 객체: 경로가 바뀌어도 이름은 그대로 -->
        <RouterLink :to="{ name: 'options-user', params: { id: 2 } }">루비 (이름)</RouterLink> |
        <RouterLink to="/study10/options/user/99">없는 회원</RouterLink>
    </section>

    <section>
        <h3>코드로 이동 ($router)</h3>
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
