import type { ReactNode } from 'react'
import styles from './Study9.module.css'

interface BasePanelProps {
  header?: ReactNode
  footer?: ReactNode
  children?: ReactNode
}

// 이름 있는 슬롯 → 그냥 props 여러 개 (화면 조각도 props로 넘길 수 있다)
function FunctionBasePanel({ header, footer, children }: BasePanelProps) {
  return (
    <div className={styles.panel}>
      <header className={styles.header}>{header}</header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>{footer}</footer>
    </div>
  )
}

export default FunctionBasePanel
