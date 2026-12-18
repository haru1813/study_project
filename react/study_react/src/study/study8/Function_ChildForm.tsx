import { useImperativeHandle, useState } from 'react'
import type { Ref } from 'react'

// 부모에게 공개할 것의 모양
export interface ChildFormHandle {
  reset: () => void
}

// React 19부터 ref도 그냥 props로 받는다 (예전엔 forwardRef로 감쌌다)
function FunctionChildForm({ ref }: { ref: Ref<ChildFormHandle> }) {
  const [text, setText] = useState('')

  // 함수형은 기본으로 아무것도 공개하지 않는다 → 공개할 것만 골라서 연다 (defineExpose)
  useImperativeHandle(ref, () => ({
    reset: () => setText(''),
  }))

  return <input value={text} onChange={(e) => setText(e.target.value)} placeholder="자식 입력칸" />
}

export default FunctionChildForm
