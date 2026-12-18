import FunctionGrandChild from './Function_GrandChild'
import styles from './Study8.module.css'

// 아버지는 theme을 받지도, 넘기지도 않는다
function FunctionMiddle() {
  return (
    <div className={styles.middle}>
      아버지 (theme 모름)
      <FunctionGrandChild />
    </div>
  )
}

export default FunctionMiddle
