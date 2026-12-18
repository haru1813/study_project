import styles from './Study7.module.css'

// 부모에게서 받을 값(props)의 타입 - ? 는 안 넘겨도 되는 값
interface UserCardProps {
  name: string
  age?: number
  isAdmin?: boolean
  hobbies?: string[]
}

// props는 함수의 매개변수 하나(객체)로 들어온다 → 구조분해하면서 기본값을 준다 (withDefaults)
function FunctionUserCard({ name, age = 0, isAdmin = false, hobbies = [] }: UserCardProps) {
  // props는 읽기 전용: name = '...' 처럼 바꾸면 안 된다
  return (
    <div className={styles.card}>
      <strong>{name}</strong> ({age}살)
      {isAdmin && <span> [관리자]</span>}
      {hobbies.length > 0 && <span> - {hobbies.join(', ')}</span>}
    </div>
  )
}

export default FunctionUserCard
