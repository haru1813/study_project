<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();

const users = ref([
  { id: 1, name: "하루" },
  { id: 2, name: "루비" },
]);

// params 값은 문자열이라 숫자로 바꾼다
const userId = computed(() => Number(route.params.id));
// 1 → 2로 바뀌어도 컴포넌트는 재사용(onMounted 다시 안 돎) → computed로 따라간다
const user = computed(() => users.value.find((u) => u.id === userId.value));
</script>
<template>
    <p v-if="user">{{ userId }}번 회원: {{ user.name }}</p>
    <p v-else>{{ userId }}번 회원은 없습니다.</p>
</template>
