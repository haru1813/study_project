<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsTimer",
  data() {
    return {
      seconds: 0,
      timerId: 0,
    };
  },
  created() {
    // 아직 화면(태그)이 없다
    console.log("[옵션 타이머] created");
  },
  mounted() {
    // 화면에 붙은 직후: 타이머 시작
    console.log("[옵션 타이머] mounted - 타이머 시작");
    this.timerId = window.setInterval(() => {
      this.seconds++;
    }, 1000);
  },
  beforeUnmount() {
    // 사라지기 직전: 타이머를 꼭 꺼야 한다
    console.log("[옵션 타이머] beforeUnmount - 타이머 정리");
    clearInterval(this.timerId);
  },
  unmounted() {
    console.log("[옵션 타이머] unmounted");
  },
});
</script>
<template>
    <p>타이머: {{ seconds }}초</p>
</template>
