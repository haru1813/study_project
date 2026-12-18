<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>
<template>
  <h1>404</h1>
  <p>{{ route.path }} 는 없는 페이지입니다.</p>
  <RouterLink to="/">처음으로</RouterLink>
</template>
