<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsBaseCard",
});
</script>
<template>
    <!-- 틀(테두리, 여백)은 자식이 책임지고, 안의 내용은 부모가 정한다 -->
    <div class="card">
        <slot>
            <!-- 부모가 아무것도 안 넣으면 이 기본 내용이 보인다 -->
            내용이 없습니다.
        </slot>
    </div>
</template>
<style scoped>
.card {
    border: 1px solid #ccc;
    padding: 4px 8px;
    margin: 4px 0;
    width: 250px;
}
</style>
