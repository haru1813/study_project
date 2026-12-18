<script lang="ts">
import { defineComponent } from "vue";
import { mapActions, mapState } from "pinia";
import { useCartStore } from "./stores/cart";

export default defineComponent({
  name: "OptionsCart",
  computed: {
    ...mapState(useCartStore, ["items", "totalCount", "totalPrice"]),
  },
  methods: {
    ...mapActions(useCartStore, ["remove", "clear"]),
  },
});
</script>
<template>
    <ul>
        <li v-for="item in items" :key="item.id">
            {{ item.name }} x {{ item.quantity }}
            <button @click="remove(item.id)">삭제</button>
        </li>
    </ul>
    <p>총 {{ totalCount }}개 / {{ totalPrice }}원</p>
    <button @click="clear">비우기</button>
</template>
