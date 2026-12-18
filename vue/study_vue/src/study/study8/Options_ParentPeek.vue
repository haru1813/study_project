<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsParentPeek",
  methods: {
    // ❌ 실무에서는 쓰지 않는다: 부모 구조를 가정하고 직접 바꾼다
    peekParent() {
      const parent = this.$parent as unknown as { secretCount: number };
      parent.secretCount++;
    },
  },
});
</script>
<template>
    <button @click="peekParent">$parent로 부모 값 직접 +1</button>
</template>
