import { Component } from 'react'
import ClassBaseCard from './Class_BaseCard'
import ClassBasePanel from './Class_BasePanel'
import ClassUserList from './Class_UserList'

const users = [
  { id: 1, name: '하루', age: 30 },
  { id: 2, name: '루비', age: 3 },
]

class ClassDefault extends Component {
  render() {
    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>children - 부모가 자식 안에 화면 조각 넣기 (슬롯)</h2>

        <section>
          <h3>children (기본 슬롯)</h3>
          {/* 같은 카드 틀에 다른 내용 */}
          <ClassBaseCard>
            <strong>루비</strong>
            <p>말티푸, 3살</p>
          </ClassBaseCard>
          <ClassBaseCard>
            <button>산책 가기</button>
          </ClassBaseCard>
        </section>

        <section>
          <h3>children 기본값 (슬롯 기본값)</h3>
          <ClassBaseCard />
        </section>

        <section>
          <h3>화면 조각을 props로 (이름 있는 슬롯)</h3>
          <ClassBasePanel header="회원 탈퇴" footer={<button>탈퇴</button>}>
            정말 탈퇴하시겠어요?
          </ClassBasePanel>
        </section>

        <h2>render props - 자식 데이터로 부모가 화면 정하기 (범위 슬롯)</h2>

        <section>
          <h3>같은 목록, 다른 모양</h3>
          {/* 자식이 user를 넘기며 함수를 부르면, 부모가 그릴 것을 돌려준다 */}
          <ClassUserList
            users={users}
            renderUser={(user) => (
              <>
                <strong>{user.name}</strong> ({user.age}살)
              </>
            )}
          />

          <ClassUserList
            users={users}
            renderUser={(user) => (
              <>
                {user.name} <button>삭제</button>
              </>
            )}
          />
        </section>
      </>
    )
  }
}

export default ClassDefault
