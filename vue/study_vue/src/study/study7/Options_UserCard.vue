<script lang="ts">
import { defineComponent, type PropType } from "vue";

export default defineComponent({
  name: "OptionsUserCard",
  // 부모에게서 받을 값(props) 정의
  props: {
    name: { type: String, required: true },
    age: { type: Number, default: 0 },
    isAdmin: Boolean,
    hobbies: { type: Array as PropType<string[]>, default: () => [] },
  },
});
</script>
<template>
    <div class="card">
        <!-- props는 data처럼 템플릿에서 바로 쓴다 (읽기 전용) -->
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
