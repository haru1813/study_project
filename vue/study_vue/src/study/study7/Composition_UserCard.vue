<script setup lang="ts">
// 부모에게서 받을 값(props) 정의 - 타입으로 선언하고 기본값은 withDefaults로
const props = withDefaults(
  defineProps<{
    name: string;
    age?: number;
    isAdmin?: boolean;
    hobbies?: string[];
  }>(),
  {
    age: 0,
    isAdmin: false,
    hobbies: () => [],
  },
);

// script 안에서는 props.name 처럼 쓴다
console.log("[컴포지션 UserCard] props.name =", props.name);
</script>
<template>
    <div class="card">
        <!-- 템플릿에서는 props. 없이 바로 쓴다 (읽기 전용) -->
        <strong>{{ name }}</strong> ({{ age }}살)
        <span v-if="isAdmin"> [관리자]</span>
        <span v-if="hobbies.length"> - {{ hobbies.join(", ") }}</span>
    </div>
</template>
<style scoped>
.card {
    border: 1px solid #ccc;
    padding: 4px 8px;
    margin: 4px 0;
    width: fit-content;
}
</style>
