import { useEffect, useState } from 'react'

function FunctionTimer() {
  const [seconds, setSeconds] = useState(0)

  // [] : 처음 화면에 붙을 때 한 번 (mounted)
  useEffect(() => {
    console.log('[함수형 타이머] 시작')
    const timerId = setInterval(() => {
      // setSeconds(seconds + 1) 로 쓰면 seconds가 처음 값 0에 갇힌다 → 이전 값을 받아서 +1
      setSeconds((prev) => prev + 1)
    }, 1000)

    // 돌려주는 함수 = 정리 함수: 화면에서 사라질 때 실행 (beforeUnmount)
    return () => {
      console.log('[함수형 타이머] 정리')
      clearInterval(timerId)
    }
  }, [])

  return <p>타이머: {seconds}초</p>
}

export default FunctionTimer
