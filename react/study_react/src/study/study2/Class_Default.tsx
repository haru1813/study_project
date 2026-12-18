import { Component } from 'react'
import type { FormEvent, KeyboardEvent, MouseEvent } from 'react'

interface State {
  count: number
  greeting: string
  clickedTag: string
  log: string
  onceCount: number
  isHover: boolean
}

class ClassDefault extends Component<object, State> {
  state: State = {
    count: 0,
    greeting: '',
    clickedTag: '',
    log: '',
    onceCount: 0,
    isHover: false,
  }

  // 메서드는 화살표 함수로 만든다
  // 일반 메서드로 만들면 onClick={this.increase} 로 넘길 때 this가 사라진다
  increase = () => {
    this.setState({ count: this.state.count + 1 })
  }

  greet = (name: string) => {
    this.setState({ greeting: `안녕하세요, ${name}님` })
  }

  // 함수만 넘기면 첫 번째 인자로 이벤트 객체가 들어온다
  showTag = (event: MouseEvent<HTMLButtonElement>) => {
    this.setState({ clickedTag: (event.target as HTMLElement).tagName })
  }

  submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault() // 수식어가 없어서 직접 호출 (.prevent)
    this.setState({ log: '폼 제출 (페이지 새로고침 없음)' })
  }

  clickParent = () => {
    this.setState({ log: '부모 클릭' })
  }

  clickChild = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation() // 직접 호출 (.stop)
    this.setState({ log: '자식 클릭' })
  }

  clickOnce = () => {
    if (this.state.onceCount > 0) return // .once 도 없어서 직접 막는다
    this.setState({ onceCount: this.state.onceCount + 1 })
  }

  search = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return // 키 수식어(.enter)도 직접 확인
    this.setState({ log: `검색: ${event.currentTarget.value}` })
  }

  render() {
    const { count, greeting, clickedTag, log, onceCount, isHover } = this.state

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>이벤트 - onClick (camelCase)</h2>

        <section>
          <h3>onClick</h3>
          {/* 화살표 함수 안에 바로 코드 */}
          <button onClick={() => this.setState({ count: count + 1 })}>onClick</button>
          <p>count: {count}</p>
        </section>

        <section>
          <h3>메서드 연결</h3>
          {/* 괄호 없이 넘긴다. this.increase() 로 쓰면 그리는 순간 바로 실행돼 버린다 */}
          <button onClick={this.increase}>increase</button>
          <p>count: {count}</p>
        </section>

        <section>
          <h3>인자 전달</h3>
          {/* 인자가 있으면 화살표 함수로 한 번 감싼다 */}
          <button onClick={() => this.greet('하루')}>하루</button>
          <button onClick={() => this.greet('루비')}>루비</button>
          <p>{greeting}</p>
        </section>

        <section>
          <h3>이벤트 객체</h3>
          <button onClick={this.showTag}>클릭한 태그 이름 보기</button>
          <p>{clickedTag}</p>
        </section>

        <h2>수식어 대신 직접 호출</h2>

        <section>
          <h3>preventDefault (.prevent)</h3>
          <form onSubmit={this.submitForm}>
            <button>제출</button>
          </form>
          <p>{log}</p>
        </section>

        <section>
          <h3>stopPropagation (.stop)</h3>
          <div onClick={this.clickParent}>
            부모 영역
            <button onClick={this.clickChild}>자식 버튼</button>
          </div>
          <p>{log}</p>
        </section>

        <section>
          <h3>한 번만 (.once)</h3>
          <button onClick={this.clickOnce}>한 번만 동작</button>
          <p>onceCount: {onceCount}</p>
        </section>

        <section>
          <h3>키 확인 (.enter)</h3>
          <input onKeyUp={this.search} placeholder="입력 후 엔터" />
          <p>{log}</p>
        </section>

        <section>
          <h3>마우스 이벤트</h3>
          <p
            onMouseEnter={() => this.setState({ isHover: true })}
            onMouseLeave={() => this.setState({ isHover: false })}
          >
            {isHover ? '마우스가 올라와 있음' : '여기에 마우스를 올려 보세요'}
          </p>
        </section>
      </>
    )
  }
}

export default ClassDefault
