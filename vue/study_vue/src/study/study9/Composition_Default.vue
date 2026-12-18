<script setup lang="ts">
import { ref } from "vue";
import CompositionBaseCard from "./Composition_BaseCard.vue";
import CompositionBasePanel from "./Composition_BasePanel.vue";
import CompositionUserList from "./Composition_UserList.vue";

const users = ref([
  { id: 1, name: "하루", age: 30 },
  { id: 2, name: "루비", age: 3 },
]);
</script>
<template>
    <h1>컴포지션 API</h1>

    <h2>슬롯 - 부모가 자식 안에 화면 조각 넣기</h2>

    <section>
        <h3>기본 슬롯</h3>
        <!-- 같은 카드 틀에 다른 내용 -->
        <CompositionBaseCard>
            <strong>루비</strong>
            <p>말티푸, 3살</p>
        </CompositionBaseCard>
        <CompositionBaseCard>
            <button>산책 가기</button>
        </CompositionBaseCard>
    </section>

    <section>
        <h3>슬롯 기본값</h3>
        <!-- 아무것도 안 넣으면 자식의 기본 내용이 나온다 -->
        <CompositionBaseCard />
    </section>

    <section>
        <h3>이름 있는 슬롯 (#이름)</h3>
        <!-- #header 는 v-slot:header 의 줄임 표현 -->
        <CompositionBasePanel>
            <template #header>회원 탈퇴</template>
            정말 탈퇴하시겠어요?
            <template #footer><button>탈퇴</button></template>
        </CompositionBasePanel>
    </section>

    <h2>범위 슬롯 - 자식 데이터로 부모가 화면 정하기</h2>

    <section>
        <h3>같은 목록, 다른 모양</h3>
        <!-- 자식이 :user로 넘긴 값을 { user }로 받는다 -->
        <CompositionUserList :users="users">
            <template #default="{ user }">
                <strong>{{ user.name }}</strong> ({{ user.age }}살)
            </template>
        </CompositionUserList>

        <CompositionUserList :users="users">
            <template #default="{ user }">
                {{ user.name }} <button>삭제</button>
            </template>
        </CompositionUserList>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
