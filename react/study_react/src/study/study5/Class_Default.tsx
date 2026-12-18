import { Component } from 'react'
import type { CSSProperties } from 'react'
import './external.css'
import styles from './Study5.module.css'

interface State {
  fontSize: number
  isActive: boolean
  hasError: boolean
  textColor: string
}

class ClassDefault extends Component<object, State> {
  state: State = {
    fontSize: 16,
    isActive: false,
    hasError: false,
    textColor: 'green',
  }

  render() {
    const { fontSize, isActive, hasError, textColor } = this.state

    // 조건에 따라 class 붙이기: 배열에 모아서 false는 빼고 공백으로 잇는다 (Vue의 :class 객체)
    const stateClass = [isActive && styles.active, hasError && styles.error].filter(Boolean).join(' ')

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>인라인 스타일</h2>

        <section>
          <h3>style 객체</h3>
          {/* 문자열 "color: orange" 는 안 된다 → 객체, 속성 이름은 camelCase */}
          <p style={{ color: 'orange', fontWeight: 'bold' }}>태그에 직접 쓴다</p>
        </section>

        <section>
          <h3>state로 style 바꾸기 (:style)</h3>
          {/* 숫자만 주면 px가 자동으로 붙는다 */}
          <p style={{ fontSize }}>글자 크기 {fontSize}px</p>
          <button onClick={() => this.setState({ fontSize: fontSize + 2 })}>크게</button>
          <button onClick={() => this.setState({ fontSize: fontSize - 2 })}>작게</button>
        </section>

        <h2>외부 스타일 (CSS 파일)</h2>

        <section>
          <h3>import './external.css' (전역)</h3>
          {/* 한 번 import 하면 앱 전체에 적용된다 */}
          <p className="study5-external">일반 CSS - 파란 글자</p>
        </section>

        <section>
          <h3>CSS Modules (scoped)</h3>
          {/* styles.scopedText 는 실제로 "_scopedText_xxxx" 같은 고유한 이름이 된다 */}
          <p className={styles.scopedText}>CSS Modules - 초록 배경</p>
          <p>실제 클래스 이름: {styles.scopedText}</p>
        </section>

        <section>
          <h3>CSS 변수 (v-bind())</h3>
          {/* --text-color 는 React 타입에 없어서 CSSProperties로 알려 준다 */}
          <p className={styles.bindText} style={{ '--text-color': textColor } as CSSProperties}>
            글자색: {textColor}
          </p>
          <button onClick={() => this.setState({ textColor: textColor === 'green' ? 'crimson' : 'green' })}>
            색 바꾸기
          </button>
        </section>

        <h2>상태에 따라 class 바꾸기</h2>

        <section>
          <h3>조건부 class (:class 객체)</h3>
          <p className={stateClass}>
            isActive: {String(isActive)}, hasError: {String(hasError)}
          </p>
          <button onClick={() => this.setState({ isActive: !isActive })}>active 토글</button>
          <button onClick={() => this.setState({ hasError: !hasError })}>error 토글</button>
        </section>

        <section>
          <h3>class 합치기 (:class 배열 + 일반 class)</h3>
          {/* className은 문자열 하나라 템플릿 리터럴로 직접 합친다 */}
          <p className={`${styles.scopedText} ${isActive ? styles.active : ''}`}>class 두 개 합치기</p>
        </section>
      </>
    )
  }
}

export default ClassDefault
