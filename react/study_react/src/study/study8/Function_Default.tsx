import { useRef, useState } from 'react'
import { ThemeContext } from './themeContext'
import FunctionMiddle from './Function_Middle'
import FunctionChildForm from './Function_ChildForm'
import type { ChildFormHandle } from './Function_ChildForm'

function FunctionDefault() {
  const [theme, setTheme] = useState('light')

  function changeTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  // 자식 컴포넌트에 붙일 ref
  const childForm = useRef<ChildFormHandle>(null)

  function resetChild() {
    // 자식이 useImperativeHandle로 공개한 reset만 부를 수 있다
    childForm.current?.reset()
  }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>Context - 조상 → 자손 (provide / inject)</h2>

      <section>
        <h3>할아버지 → 아버지 → 손자</h3>
        <p>할아버지의 theme: {theme}</p>
        {/* value로 감싼 안쪽 자손 누구나 꺼내 쓸 수 있다 (provide) */}
        {/* React 19부터 <ThemeContext.Provider> 대신 <ThemeContext> 로 써도 된다 */}
        <ThemeContext value={{ theme, changeTheme }}>
          <FunctionMiddle />
        </ThemeContext>
      </section>

      <h2>부모 → 자식 조회 (ref + useImperativeHandle)</h2>

      <section>
        <h3>부모가 자식 함수 부르기</h3>
        <FunctionChildForm ref={childForm} />
        <button onClick={resetChild}>자식 입력칸 초기화 (부모 버튼)</button>
      </section>

      <h2>자식 → 부모 조회 ($parent)</h2>

      <section>
        <h3>React에는 $parent가 없다</h3>
        <p>자식이 부모에게 뭔가 해야 하면 콜백 props를 쓴다 (study7 참고)</p>
      </section>
    </>
  )
}

export default FunctionDefault
