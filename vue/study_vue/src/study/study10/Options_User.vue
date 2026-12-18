<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsUser",
  data() {
    return {
      users: [
        { id: 1, name: "하루" },
        { id: 2, name: "루비" },
      ],
    };
  },
  computed: {
    // params 값은 문자열이라 숫자로 바꾼다
    userId(): number {
      return Number(this.$route.params.id);
    },
    // 1 → 2로 바뀌어도 컴포넌트는 재사용(mounted 다시 안 돎) → computed로 따라간다
    user() {
      return this.users.find((u) => u.id === this.userId);
    },
  },
});
</script>
<template>
    <p v-if="user">{{ userId }}번 회원: {{ user.name }}</p>
    <p v-else>{{ userId }}번 회원은 없습니다.</p>
</template>
