<script lang="ts">
import { defineComponent } from "vue";
import OptionsBaseCard from "./Options_BaseCard.vue";
import OptionsBasePanel from "./Options_BasePanel.vue";
import OptionsUserList from "./Options_UserList.vue";

export default defineComponent({
  name: "OptionsDefault",
  components: { OptionsBaseCard, OptionsBasePanel, OptionsUserList },
  data() {
    return {
      users: [
        { id: 1, name: "하루", age: 30 },
        { id: 2, name: "루비", age: 3 },
      ],
    };
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>슬롯 - 부모가 자식 안에 화면 조각 넣기</h2>

    <section>
        <h3>기본 슬롯</h3>
        <!-- 같은 카드 틀에 다른 내용 -->
        <OptionsBaseCard>
            <strong>루비</strong>
            <p>말티푸, 3살</p>
        </OptionsBaseCard>
        <OptionsBaseCard>
            <button>산책 가기</button>
        </OptionsBaseCard>
    </section>

    <section>
        <h3>슬롯 기본값</h3>
        <!-- 아무것도 안 넣으면 자식의 기본 내용이 나온다 -->
        <OptionsBaseCard />
    </section>

    <section>
        <h3>이름 있는 슬롯 (#이름)</h3>
        <!-- #header 는 v-slot:header 의 줄임 표현 -->
        <OptionsBasePanel>
            <template #header>회원 탈퇴</template>
            정말 탈퇴하시겠어요?
            <template #footer><button>탈퇴</button></template>
        </OptionsBasePanel>
    </section>

    <h2>범위 슬롯 - 자식 데이터로 부모가 화면 정하기</h2>

    <section>
        <h3>같은 목록, 다른 모양</h3>
        <!-- 자식이 :user로 넘긴 값을 { user }로 받는다 -->
        <OptionsUserList :users="users">
            <template #default="{ user }">
                <strong>{{ user.name }}</strong> ({{ user.age }}살)
            </template>
        </OptionsUserList>

        <OptionsUserList :users="users">
            <template #default="{ user }">
                {{ user.name }} <button>삭제</button>
            </template>
        </OptionsUserList>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
