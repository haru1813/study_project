<script setup lang="ts">
import { ref } from "vue";

// 부모에게 보낼 이벤트 정의 - 이벤트 이름: [넘길 값의 타입]
const emit = defineEmits<{
  increase: [step: number];
  sendMessage: [text: string];
}>();

const text = ref("");

function send() {
  emit("sendMessage", text.value);
  text.value = "";
}
</script>
<template>
    <div class="card">
        <button @click="emit('increase', 1)">+1 보내기</button>
        <button @click="emit('increase', 10)">+10 보내기</button>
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
