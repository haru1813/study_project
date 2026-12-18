<script lang="ts">
import { defineComponent } from "vue";

// 옵션 API + TypeScript에서는 inject로 받은 값의 타입을 Vue가 알려 주지 못한다
// 그래서 타입을 붙인 computed / method로 한 번 감싸서 쓴다
type Injected = { theme: string; changeTheme: () => void };

export default defineComponent({
  name: "OptionsGrandChild",
  // 조상이 provide한 값을 이름으로 꺼내 쓴다 (중간 컴포넌트를 거치지 않음)
  inject: ["theme", "changeTheme"],
  computed: {
    currentTheme(): string {
      return (this as unknown as Injected).theme;
    },
  },
  methods: {
    toggleTheme() {
      // 값을 바꿀 때는 조상이 함께 준 함수를 부른다
      (this as unknown as Injected).changeTheme();
    },
  },
});
</script>
<template>
    <div :class="['box', currentTheme]">
        손자: 할아버지가 준 theme = {{ currentTheme }}
        <button @click="toggleTheme">테마 바꾸기</button>
    </div>
</template>
<style scoped>
.box {
    padding: 4px 8px;
    border: 1px solid #ccc;
}

.dark {
    background: #333;
    color: #fff;
}
</style>
