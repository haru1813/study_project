<script lang="ts">
import { defineComponent } from "vue";
import OptionsGrandChild from "./Options_GrandChild.vue";

export default defineComponent({
  name: "OptionsMiddle",
  components: { OptionsGrandChild },
});
</script>
<template>
    <!-- 아버지는 theme을 받지도, 넘기지도 않는다 -->
    <div class="middle">
        아버지 (theme 모름)
        <OptionsGrandChild />
    </div>
</template>
<style scoped>
.middle {
    padding: 4px 8px;
    border: 1px dashed #999;
}
</style>
