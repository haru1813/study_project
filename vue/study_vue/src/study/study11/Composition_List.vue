<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

// ?page=3 → query.page = "3" (없으면 1)
const page = computed(() => Number(route.query.page ?? 1));

function goPage(page: number) {
  // 경로는 그대로, 쿼리만 바꾼다
  router.push({ query: { page } });
}
</script>
<template>
    <h3>목록 (쿼리스트링)</h3>
    <p>{{ page }} 페이지</p>
    <button :disabled="page <= 1" @click="goPage(page - 1)">이전</button>
    <button @click="goPage(page + 1)">다음</button>
</template>
