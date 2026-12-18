import { Component } from 'react'
import type { ReactNode } from 'react'
import styles from './Study9.module.css'

class ClassBaseCard extends Component<{ children?: ReactNode }> {
  render() {
    // 태그 사이에 넣은 내용은 this.props.children 으로 들어온다
    return <div className={styles.card}>{this.props.children ?? '내용이 없습니다.'}</div>
  }
}

export default ClassBaseCard
