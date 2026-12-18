<script setup lang="ts">
import { ref, provide } from "vue";
import CompositionMiddle from "./Composition_Middle.vue";
import CompositionChildForm from "./Composition_ChildForm.vue";

const theme = ref("light");

function changeTheme() {
  theme.value = theme.value === "light" ? "dark" : "light";
}

// provide("이름", 값) - ref를 그대로 주면 반응형이 유지된다
provide("theme", theme);
provide("changeTheme", changeTheme);

// 컴포넌트에 붙인 템플릿 ref
const childForm = ref<InstanceType<typeof CompositionChildForm> | null>(null);

function resetChild() {
  // 자식이 defineExpose로 공개한 reset만 부를 수 있다
  childForm.value?.reset();
}
</script>
<template>
    <h1>컴포지션 API</h1>

    <h2>provide / inject - 조상 → 자손 (중간 건너뛰기)</h2>

    <section>
        <h3>할아버지 → 아버지 → 손자</h3>
        <p>할아버지의 theme: {{ theme }}</p>
        <CompositionMiddle />
    </section>

    <h2>부모 → 자식 조회 (ref + defineExpose)</h2>

    <section>
        <h3>부모가 자식 함수 부르기</h3>
        <CompositionChildForm ref="childForm" />
        <button @click="resetChild">자식 입력칸 초기화 (부모 버튼)</button>
    </section>

    <h2>자식 → 부모 조회 ($parent)</h2>

    <section>
        <h3>컴포지션 API에는 공식 방법이 없다</h3>
        <!-- <script setup>에서는 $parent를 쓰지 않는다. 자식 → 부모는 emit으로 부탁한다 -->
        <p>자식이 부모에게 뭔가 해야 하면 emit을 쓴다 (study7 참고)</p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
