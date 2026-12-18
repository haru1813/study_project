<script lang="ts">
import { defineComponent } from "vue";
import OptionsUserCard from "./Options_UserCard.vue";
import OptionsChildControl from "./Options_ChildControl.vue";

export default defineComponent({
  name: "OptionsDefault",
  components: { OptionsUserCard, OptionsChildControl },
  data() {
    return {
      rubyAge: 3,
      users: [
        { id: 1, name: "하루", age: 30, isAdmin: true },
        { id: 2, name: "루비", age: 3, isAdmin: false },
      ],
      count: 0,
      received: "",
    };
  },
  methods: {
    // 자식이 보낸 값이 매개변수로 들어온다
    handleIncrease(step: number) {
      this.count += step;
    },
    handleMessage(text: string) {
      this.received = text;
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>props - 부모 → 자식</h2>

    <section>
        <h3>문자열 그대로 넘기기</h3>
        <!-- : 없이 쓰면 항상 문자열 -->
        <OptionsUserCard name="루비" />
    </section>

    <section>
        <h3>v-bind로 넘기기 (숫자, 불리언, 배열)</h3>
        <!-- 숫자·변수·배열은 : 를 붙인다 / isAdmin은 템플릿에서 is-admin으로도 쓸 수 있다 -->
        <OptionsUserCard name="하루" :age="30" :is-admin="true" :hobbies="['게임', '팔씨름']" />
    </section>

    <section>
        <h3>부모 값이 바뀌면 자식도 바뀐다 (단방향)</h3>
        <button @click="rubyAge++">루비 나이 +1 (부모에서)</button>
        <OptionsUserCard name="루비" :age="rubyAge" />
    </section>

    <section>
        <h3>v-for로 여러 개</h3>
        <OptionsUserCard
            v-for="user in users"
            :key="user.id"
            :name="user.name"
            :age="user.age"
            :is-admin="user.isAdmin"
        />
    </section>

    <h2>emit - 자식 → 부모</h2>

    <section>
        <h3>자식이 보낸 이벤트 받기</h3>
        <!-- 자식의 $emit("increase", 값) → 부모의 @increase -->
        <!-- 자식의 sendMessage → 부모에서는 @send-message 로도 쓸 수 있다 -->
        <OptionsChildControl @increase="handleIncrease" @send-message="handleMessage" />
        <p>부모의 count: {{ count }}</p>
        <p>부모가 받은 메시지: {{ received }}</p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
