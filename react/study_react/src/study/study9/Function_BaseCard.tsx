import type { ReactNode } from 'react'
import styles from './Study9.module.css'

// 태그 사이에 넣은 내용은 children 이라는 props로 들어온다 (기본 슬롯)
function FunctionBaseCard({ children }: { children?: ReactNode }) {
  // 틀은 자식이, 안의 내용은 부모가 / 아무것도 안 넣으면 기본 내용 (슬롯 기본값)
  return <div className={styles.card}>{children ?? '내용이 없습니다.'}</div>
}

export default FunctionBaseCard
