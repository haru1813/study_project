<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsList",
  computed: {
    // ?page=3 → query.page = "3" (없으면 1)
    page(): number {
      return Number(this.$route.query.page ?? 1);
    },
  },
  methods: {
    goPage(page: number) {
      // 경로는 그대로, 쿼리만 바꾼다
      this.$router.push({ query: { page } });
    },
  },
});
</script>
<template>
    <h3>목록 (쿼리스트링)</h3>
    <p>{{ page }} 페이지</p>
    <button :disabled="page <= 1" @click="goPage(page - 1)">이전</button>
    <button @click="goPage(page + 1)">다음</button>
</template>
