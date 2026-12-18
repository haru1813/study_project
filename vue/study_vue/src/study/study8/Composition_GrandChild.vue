<script setup lang="ts">
import { inject, ref, type Ref } from "vue";

// inject("이름", 기본값) - 조상이 provide하지 않았을 때를 대비해 기본값을 준다
const theme = inject<Ref<string>>("theme", ref("light"));
const changeTheme = inject<() => void>("changeTheme", () => {});
</script>
<template>
    <div :class="['box', theme]">
        손자: 할아버지가 준 theme = {{ theme }}
        <!-- 값을 바꿀 때는 조상이 함께 준 함수를 부른다 -->
        <button @click="changeTheme">테마 바꾸기</button>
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
