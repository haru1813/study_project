<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsBasePanel",
});
</script>
<template>
    <!-- 구멍이 여러 개일 때는 name으로 구분한다 -->
    <div class="panel">
        <header><slot name="header"></slot></header>
        <main><slot></slot></main>
        <footer><slot name="footer"></slot></footer>
    </div>
</template>
<style scoped>
.panel {
    border: 1px solid #999;
    width: 250px;
}

header {
    background: #eee;
    font-weight: bold;
    padding: 4px 8px;
}

main {
    padding: 8px;
}

footer {
    border-top: 1px solid #ccc;
    padding: 4px 8px;
    text-align: right;
}
</style>
