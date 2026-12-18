<script lang="ts">
import { defineComponent } from "vue";
import { mapActions } from "pinia";
import { useCartStore } from "./stores/cart";

export default defineComponent({
  name: "OptionsProductList",
  data() {
    return {
      products: [
        { id: 1, name: "사료", price: 20000 },
        { id: 2, name: "간식", price: 5000 },
        { id: 3, name: "장난감", price: 8000 },
      ],
    };
  },
  methods: {
    ...mapActions(useCartStore, ["add"]),
  },
});
</script>
<template>
    <ul>
        <li v-for="product in products" :key="product.id">
            {{ product.name }} {{ product.price }}원
            <button @click="add(product)">담기</button>
        </li>
    </ul>
</template>
