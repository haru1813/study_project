import { Component } from 'react'
import styles from './Study7.module.css'

interface UserCardProps {
  name: string
  age?: number
  isAdmin?: boolean
  hobbies?: string[]
}

// Component<props 타입, state 타입>
class ClassUserCard extends Component<UserCardProps> {
  // 기본값은 static defaultProps
  static defaultProps = {
    age: 0,
    isAdmin: false,
    hobbies: [],
  }

  render() {
    // props는 this.props 로 읽는다 (읽기 전용)
    const { name, age, isAdmin, hobbies = [] } = this.props

    return (
      <div className={styles.card}>
        <strong>{name}</strong> ({age}살)
        {isAdmin && <span> [관리자]</span>}
        {hobbies.length > 0 && <span> - {hobbies.join(', ')}</span>}
      </div>
    )
  }
}

export default ClassUserCard
