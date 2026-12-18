<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsChildControl",
  // 부모에게 보낼 이벤트 이름 정의
  emits: ["increase", "sendMessage"],
  data() {
    return {
      text: "",
    };
  },
  methods: {
    send() {
      // $emit("이벤트 이름", 넘길 값)
      this.$emit("sendMessage", this.text);
      this.text = "";
    },
  },
});
</script>
<template>
    <div class="card">
        <button @click="$emit('increase', 1)">+1 보내기</button>
        <button @click="$emit('increase', 10)">+10 보내기</button>
        <br />
        <input v-model="text" placeholder="부모에게 보낼 메시지" />
        <button @click="send">보내기</button>
    </div>
</template>
<style scoped>
.card {
    border: 1px dashed #999;
    padding: 4px 8px;
    width: fit-content;
}
</style>
