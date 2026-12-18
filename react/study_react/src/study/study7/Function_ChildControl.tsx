import { useState } from 'react'
import styles from './Study7.module.css'

// emit 대신 부모가 함수를 props로 내려준다 (이름은 보통 on으로 시작)
interface ChildControlProps {
  onIncrease: (step: number) => void
  onSendMessage: (text: string) => void
}

function FunctionChildControl({ onIncrease, onSendMessage }: ChildControlProps) {
  const [text, setText] = useState('')

  function send() {
    onSendMessage(text) // 부모의 함수를 호출 = emit
    setText('')
  }

  return (
    <div className={styles.controlCard}>
      <button onClick={() => onIncrease(1)}>+1 보내기</button>
      <button onClick={() => onIncrease(10)}>+10 보내기</button>
      <br />
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="부모에게 보낼 메시지" />
      <button onClick={send}>보내기</button>
    </div>
  )
}

export default FunctionChildControl
