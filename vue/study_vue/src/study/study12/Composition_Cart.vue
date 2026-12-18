<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useCartStore } from "./stores/cart";

const cart = useCartStore();

// 그냥 구조분해하면 반응성이 끊긴다 → state, getters는 storeToRefs
const { items, totalCount, totalPrice } = storeToRefs(cart);
// actions(함수)는 그냥 꺼내도 된다
const { remove, clear } = cart;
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
