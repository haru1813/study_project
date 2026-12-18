<script lang="ts">
import { defineComponent, type PropType } from "vue";

type User = { id: number; name: string; age: number };

export default defineComponent({
  name: "OptionsUserList",
  props: {
    users: { type: Array as PropType<User[]>, required: true },
  },
});
</script>
<template>
    <!-- 반복은 자식이 하고, 한 줄을 어떻게 보여 줄지는 부모가 정한다 -->
    <ul>
        <li v-for="user in users" :key="user.id">
            <!-- :user로 슬롯 쪽(부모)에 데이터를 넘겨준다 -->
            <slot :user="user">{{ user.name }}</slot>
        </li>
    </ul>
</template>
