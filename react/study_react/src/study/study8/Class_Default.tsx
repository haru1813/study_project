import { Component, createRef } from 'react'
import { ThemeContext } from './themeContext'
import ClassMiddle from './Class_Middle'
import ClassChildForm from './Class_ChildForm'

interface State {
  theme: string
}

class ClassDefault extends Component<object, State> {
  state: State = { theme: 'light' }

  changeTheme = () => {
    this.setState({ theme: this.state.theme === 'light' ? 'dark' : 'light' })
  }

  // 클래스 컴포넌트에 붙인 ref → 자식 인스턴스가 들어온다
  childForm = createRef<ClassChildForm>()

  resetChild = () => {
    this.childForm.current?.reset()
  }

  render() {
    const { theme } = this.state

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>Context - 조상 → 자손 (provide / inject)</h2>

        <section>
          <h3>할아버지 → 아버지 → 손자</h3>
          <p>할아버지의 theme: {theme}</p>
          {/* 예전 방식: <Context.Provider value={...}> */}
          <ThemeContext.Provider value={{ theme, changeTheme: this.changeTheme }}>
            <ClassMiddle />
          </ThemeContext.Provider>
        </section>

        <h2>부모 → 자식 조회 (createRef)</h2>

        <section>
          <h3>부모가 자식 메서드 부르기</h3>
          <ClassChildForm ref={this.childForm} />
          <button onClick={this.resetChild}>자식 입력칸 초기화 (부모 버튼)</button>
        </section>

        <h2>자식 → 부모 조회 ($parent)</h2>

        <section>
          <h3>React에는 $parent가 없다</h3>
          <p>자식이 부모에게 뭔가 해야 하면 콜백 props를 쓴다 (study7 참고)</p>
        </section>
      </>
    )
  }
}

export default ClassDefault
