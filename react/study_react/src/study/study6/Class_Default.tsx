import { Component, createRef } from 'react'
import ClassTimer from './Class_Timer'
import styles from './Study6.module.css'

interface State {
  showTimer: boolean
  users: string[]
  isLoading: boolean
  count: number
  messages: string[]
  boxWidth: number
}

class ClassDefault extends Component<object, State> {
  state: State = {
    showTimer: true,
    users: [],
    isLoading: true,
    count: 0,
    messages: ['메시지 1', '메시지 2', '메시지 3'],
    boxWidth: 0,
  }

  // createRef: 클래스형의 useRef
  nameInput = createRef<HTMLInputElement>()
  messageBox = createRef<HTMLDivElement>()
  loadingId = 0

  componentDidMount() {
    console.log('[클래스형] componentDidMount')
    // 화면이 뜨면 데이터 불러오기 (1초 뒤 응답이 오는 API라고 가정)
    this.loadingId = window.setTimeout(() => {
      this.setState({ users: ['하루', '루비'], isLoading: false })
    }, 1000)
    this.nameInput.current?.focus()
  }

  componentDidUpdate() {
    // 상태가 바뀌어 화면이 다시 그려진 뒤 (updated)
    console.log('[클래스형] componentDidUpdate')
  }

  componentWillUnmount() {
    clearTimeout(this.loadingId)
  }

  focusInput = () => {
    this.nameInput.current?.focus()
  }

  addMessage = () => {
    const { messages } = this.state
    // setState의 두 번째 인자 = 화면에 그려진 뒤 실행 ($nextTick)
    this.setState({ messages: [...messages, `메시지 ${messages.length + 1}`] }, () => {
      const box = this.messageBox.current
      if (box) box.scrollTop = box.scrollHeight
    })
  }

  measureWidth = () => {
    this.setState({ boxWidth: this.messageBox.current?.offsetWidth ?? 0 })
  }

  render() {
    const { showTimer, users, isLoading, count, messages, boxWidth } = this.state

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>라이프사이클</h2>
        {/* F12 콘솔을 열고 보면서 버튼을 눌러 보기 */}

        <section>
          <h3>componentDidMount - 화면이 뜨면 데이터 불러오기</h3>
          {isLoading ? (
            <p>불러오는 중...</p>
          ) : (
            <ul>
              {users.map((user) => (
                <li key={user}>{user}</li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h3>componentDidMount / componentWillUnmount - 타이머 시작과 정리</h3>
          <button onClick={() => this.setState({ showTimer: !showTimer })}>
            타이머 {showTimer ? '없애기' : '만들기'}
          </button>
          {/* false가 되면 자식 컴포넌트가 사라진다 (unmount) */}
          {showTimer && <ClassTimer />}
        </section>

        <section>
          <h3>componentDidUpdate</h3>
          <button onClick={() => this.setState({ count: count + 1 })}>count: {count}</button>
        </section>

        <h2>createRef - 태그 직접 다루기</h2>

        <section>
          <h3>focus</h3>
          <input ref={this.nameInput} placeholder="자동 포커스" />
          <button onClick={this.focusInput}>다시 포커스</button>
        </section>

        <section>
          <h3>scroll ($nextTick 대신 setState 콜백)</h3>
          <div ref={this.messageBox} className={styles.messageBox}>
            {messages.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
          <button onClick={this.addMessage}>메시지 추가</button>
        </section>

        <section>
          <h3>크기 재기</h3>
          <button onClick={this.measureWidth}>위 메시지 박스 너비 재기</button>
          <p>너비: {boxWidth}px</p>
        </section>
      </>
    )
  }
}

export default ClassDefault
