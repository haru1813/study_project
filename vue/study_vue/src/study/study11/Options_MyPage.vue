<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsMyPage",
  data() {
    return { memo: "" };
  },
  // 컴포넌트 가드: 이 화면을 떠나기 직전
  beforeRouteLeave() {
    if (this.memo && !confirm("저장 안 한 메모가 있어요. 나갈까요?")) {
      return false; // 이동 취소
    }
  },
});
</script>
<template>
    <h3>마이페이지 (로그인 필요)</h3>
    <textarea v-model="memo"></textarea>
</template>
