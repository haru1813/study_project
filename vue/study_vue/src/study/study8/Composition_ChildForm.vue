<script setup lang="ts">
import { ref } from "vue";

const text = ref("");

function reset() {
  text.value = "";
}

// <script setup>은 기본으로 아무것도 공개하지 않는다
// 부모가 쓸 수 있게 공개할 것만 골라서 연다
defineExpose({ reset });
</script>
<template>
    <input v-model="text" placeholder="자식 입력칸" />
</template>
