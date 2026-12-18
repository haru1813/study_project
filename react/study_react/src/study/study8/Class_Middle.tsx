import { Component } from 'react'
import ClassGrandChild from './Class_GrandChild'
import styles from './Study8.module.css'

// 아버지는 theme을 받지도, 넘기지도 않는다
class ClassMiddle extends Component {
  render() {
    return (
      <div className={styles.middle}>
        아버지 (theme 모름)
        <ClassGrandChild />
      </div>
    )
  }
}

export default ClassMiddle
