import { Component } from 'react'
import './Study1.css'

// 바뀌면 화면이 다시 그려져야 하는 값의 타입
interface State {
  isVisible: boolean
  isShown: boolean
}

// 클래스형: Component를 상속하고 render()가 화면을 돌려준다
class ClassDefault extends Component<object, State> {
  // 바뀌면 화면이 다시 그려져야 하는 값 → this.state (Vue 옵션 API의 data)
  state: State = {
    isVisible: true,
    isShown: true,
  }

  // 바뀌지 않는 값은 그냥 필드
  name = '루비'
  age = 20
  message = '<p>안녕하세요</p>'
  className = 'red-color'
  score = 60
  fruits = ['사과', '바나나', '딸기']
  users = [
    { id: 1, name: '하루' },
    { id: 2, name: '루비' },
  ]

  render() {
    // if / else if / else 는 JSX 안에 못 쓴다 → 밖에서 미리 계산
    let grade
    if (this.score >= 90) grade = 'A'
    else if (this.score >= 80) grade = 'B'
    else grade = 'C'

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>보간 - {'{ }'} 한 겹</h2>

        <section>
          <h3>텍스트 보간</h3>
          <p>이름: {this.name}</p>
          <p>나이: {this.age}</p>
        </section>

        <section>
          <h3>자바스크립트 표현식</h3>
          <p>나이 + 10: {this.age + 10}</p>
        </section>

        <section>
          <h3>HTML 그대로 넣기 (v-html)</h3>
          {/* 이름부터 위험하다고 경고: 사용자 입력은 넣지 말 것 */}
          <div dangerouslySetInnerHTML={{ __html: this.message }} />
        </section>

        <section>
          <h3>문자 그대로 (v-text)</h3>
          {/* 기본이 문자 그대로 출력 → 태그가 글자로 보인다 */}
          <p>{this.message}</p>
        </section>

        <h2>속성 바인딩 (v-bind)</h2>

        <section>
          <h3>className</h3>
          {/* class는 JS 예약어라 className */}
          <p className={this.className}>이것은 빨간색입니다.</p>
        </section>

        <h2>조건부 렌더링 (v-if)</h2>

        <section>
          <h3>&&</h3>
          {/* 값을 바꿀 땐 this.setState (직접 대입하면 화면이 안 바뀐다) */}
          <button onClick={() => this.setState({ isVisible: !this.state.isVisible })}>
            보이기/숨기기
          </button>
          {this.state.isVisible && <p>지금 보입니다.</p>}
        </section>

        <section>
          <h3>삼항 연산자 (v-if / v-else)</h3>
          <p>{this.score >= 60 ? '합격' : '불합격'}</p>
        </section>

        <section>
          <h3>if / else if / else (v-else-if)</h3>
          <p>{grade} 학점</p>
        </section>

        <section>
          <h3>style로 숨기기 (v-show)</h3>
          <button onClick={() => this.setState({ isShown: !this.state.isShown })}>
            보이기/숨기기
          </button>
          <p style={{ display: this.state.isShown ? '' : 'none' }}>지금 보입니다.</p>
        </section>

        <h2>목록 렌더링 (v-for)</h2>

        <section>
          <h3>배열 map</h3>
          <ul>
            {this.fruits.map((fruit, index) => (
              <li key={index}>
                {index}: {fruit}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>객체 배열 map</h3>
          {/* key에는 겹치지 않는 고유한 값(id)을 넣는다 */}
          <ul>
            {this.users.map((user) => (
              <li key={user.id}>
                {user.id} - {user.name}
              </li>
            ))}
          </ul>
        </section>
      </>
    )
  }
}

export default ClassDefault
