<script lang="ts">
import { defineComponent, computed } from "vue";
import OptionsMiddle from "./Options_Middle.vue";
import OptionsChildForm from "./Options_ChildForm.vue";
import OptionsParentPeek from "./Options_ParentPeek.vue";

export default defineComponent({
  name: "OptionsDefault",
  components: { OptionsMiddle, OptionsChildForm, OptionsParentPeek },
  data() {
    return {
      theme: "light",
      secretCount: 0,
    };
  },
  // 자손에게 줄 값
  // this.theme을 그대로 주면 바뀌어도 자손이 모른다 → computed로 감싸서 반응형으로 준다
  provide() {
    return {
      theme: computed(() => this.theme),
      changeTheme: this.changeTheme,
    };
  },
  methods: {
    changeTheme() {
      this.theme = this.theme === "light" ? "dark" : "light";
    },
    resetChild() {
      // 자식 컴포넌트를 $refs로 잡아서 메서드를 직접 부른다
      (this.$refs.childForm as InstanceType<typeof OptionsChildForm>).reset();
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>provide / inject - 조상 → 자손 (중간 건너뛰기)</h2>

    <section>
        <h3>할아버지 → 아버지 → 손자</h3>
        <p>할아버지의 theme: {{ theme }}</p>
        <OptionsMiddle />
    </section>

    <h2>부모 → 자식 조회 ($refs)</h2>

    <section>
        <h3>부모가 자식 메서드 부르기</h3>
        <OptionsChildForm ref="childForm" />
        <button @click="resetChild">자식 입력칸 초기화 (부모 버튼)</button>
    </section>

    <h2>자식 → 부모 조회 ($parent)</h2>

    <section>
        <h3>$parent (실무에서는 쓰지 않기)</h3>
        <p>부모의 secretCount: {{ secretCount }}</p>
        <OptionsParentPeek />
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
