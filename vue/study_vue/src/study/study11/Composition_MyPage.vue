<script setup lang="ts">
import { ref } from "vue";
import { onBeforeRouteLeave } from "vue-router";

const memo = ref("");

// 컴포넌트 가드: 이 화면을 떠나기 직전
onBeforeRouteLeave(() => {
  if (memo.value && !confirm("저장 안 한 메모가 있어요. 나갈까요?")) {
    return false; // 이동 취소
  }
});
</script>
<template>
    <h3>마이페이지 (로그인 필요)</h3>
    <textarea v-model="memo"></textarea>
</template>
