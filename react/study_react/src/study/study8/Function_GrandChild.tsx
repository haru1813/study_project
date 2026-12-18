import { useContext } from 'react'
import { ThemeContext } from './themeContext'
import styles from './Study8.module.css'

function FunctionGrandChild() {
  // useContext: 가장 가까운 조상이 넣어 준 값을 꺼낸다 (inject)
  const { theme, changeTheme } = useContext(ThemeContext)

  return (
    <div className={`${styles.box} ${theme === 'dark' ? styles.dark : ''}`}>
      손자: 할아버지가 준 theme = {theme}
      {/* 값을 바꿀 때는 조상이 함께 준 함수를 부른다 */}
      <button onClick={changeTheme}>테마 바꾸기</button>
    </div>
  )
}

export default FunctionGrandChild
