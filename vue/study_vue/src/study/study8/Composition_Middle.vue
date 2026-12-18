<script setup lang="ts">
import CompositionGrandChild from "./Composition_GrandChild.vue";
</script>
<template>
    <!-- 아버지는 theme을 받지도, 넘기지도 않는다 -->
    <div class="middle">
        아버지 (theme 모름)
        <CompositionGrandChild />
    </div>
</template>
<style scoped>
.middle {
    padding: 4px 8px;
    border: 1px dashed #999;
}
</style>
