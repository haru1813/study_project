import { Component } from 'react'
import ClassUserCard from './Class_UserCard'
import ClassChildControl from './Class_ChildControl'

const users = [
  { id: 1, name: '하루', age: 30, isAdmin: true },
  { id: 2, name: '루비', age: 3, isAdmin: false },
]

interface State {
  rubyAge: number
  count: number
  received: string
}

class ClassDefault extends Component<object, State> {
  state: State = {
    rubyAge: 3,
    count: 0,
    received: '',
  }

  // 자식이 호출하면서 넘긴 값이 매개변수로 들어온다
  handleIncrease = (step: number) => {
    this.setState({ count: this.state.count + step })
  }

  handleMessage = (text: string) => {
    this.setState({ received: text })
  }

  render() {
    const { rubyAge, count, received } = this.state

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>props - 부모 → 자식</h2>

        <section>
          <h3>문자열 그대로 넘기기</h3>
          {/* 따옴표면 문자열 */}
          <ClassUserCard name="루비" />
        </section>

        <section>
          <h3>{'{ }'}로 넘기기 (숫자, 불리언, 배열)</h3>
          {/* 이름만 쓰면 true (isAdmin = isAdmin={true}) / kebab-case 변환은 없다 */}
          <ClassUserCard name="하루" age={30} isAdmin hobbies={['게임', '팔씨름']} />
        </section>

        <section>
          <h3>부모 값이 바뀌면 자식도 바뀐다 (단방향)</h3>
          <button onClick={() => this.setState({ rubyAge: rubyAge + 1 })}>루비 나이 +1 (부모에서)</button>
          <ClassUserCard name="루비" age={rubyAge} />
        </section>

        <section>
          <h3>map으로 여러 개</h3>
          {/* {...user} : 객체의 속성을 전부 props로 펼쳐서 넘긴다 */}
          {users.map((user) => (
            <ClassUserCard key={user.id} {...user} />
          ))}
        </section>

        <h2>콜백 props - 자식 → 부모 (emit)</h2>

        <section>
          <h3>자식에게 함수 내려주기</h3>
          {/* 메서드를 화살표 함수로 만들어 둬서 this가 유지된다 */}
          <ClassChildControl onIncrease={this.handleIncrease} onSendMessage={this.handleMessage} />
          <p>부모의 count: {count}</p>
          <p>부모가 받은 메시지: {received}</p>
        </section>
      </>
    )
  }
}

export default ClassDefault
