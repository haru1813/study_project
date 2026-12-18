<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsChildForm",
  data() {
    return {
      text: "",
    };
  },
  methods: {
    // 부모가 $refs로 직접 부를 메서드
    reset() {
      this.text = "";
    },
  },
});
</script>
<template>
    <input v-model="text" placeholder="자식 입력칸" />
</template>
