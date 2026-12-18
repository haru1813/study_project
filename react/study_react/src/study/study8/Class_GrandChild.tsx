import { Component } from 'react'
import type { ContextType } from 'react'
import { ThemeContext } from './themeContext'
import styles from './Study8.module.css'

class ClassGrandChild extends Component {
  // 클래스형은 static contextType 으로 Context를 하나 연결하고 this.context 로 읽는다
  static contextType = ThemeContext
  declare context: ContextType<typeof ThemeContext>

  render() {
    const { theme, changeTheme } = this.context

    return (
      <div className={`${styles.box} ${theme === 'dark' ? styles.dark : ''}`}>
        손자: 할아버지가 준 theme = {theme}
        <button onClick={changeTheme}>테마 바꾸기</button>
      </div>
    )
  }
}

export default ClassGrandChild
