<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsDefault",
  // 데이터 정의하기
  data() {
    return {
      name: "루비",
      age: 20,
    };
  },
});
</script>
<template>
    <h1>옵션 API</h1>
    <h2>데이터 보간</h2>
    <h3>텍스트 보간</h3>
    <p>이름: {{ name }}</p>
    <p>나이: {{ age }}</p>
    <h3>자바스크립트 표현식</h3>
    <p>나이 + 10: {{ age + 10 }}</p>
    
</template>
<style>
</style>
