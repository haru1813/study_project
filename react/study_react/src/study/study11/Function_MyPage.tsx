import { useState } from 'react'

function FunctionMyPage() {
  const [memo, setMemo] = useState('')

  return (
    <>
      <h3>마이페이지 (로그인 필요)</h3>
      <textarea value={memo} onChange={(e) => setMemo(e.target.value)} />
    </>
  )
}

export default FunctionMyPage
