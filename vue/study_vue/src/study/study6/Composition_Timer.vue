<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, onUnmounted } from "vue";

const seconds = ref(0);
let timerId = 0;

// <script setup> 본문 자체가 옵션 API의 created에 해당한다
console.log("[컴포지션 타이머] setup (created)");

onMounted(() => {
  console.log("[컴포지션 타이머] onMounted - 타이머 시작");
  timerId = window.setInterval(() => {
    seconds.value++;
  }, 1000);
});

onBeforeUnmount(() => {
  console.log("[컴포지션 타이머] onBeforeUnmount - 타이머 정리");
  clearInterval(timerId);
});

onUnmounted(() => {
  console.log("[컴포지션 타이머] onUnmounted");
});
</script>
<template>
    <p>타이머: {{ seconds }}초</p>
</template>
