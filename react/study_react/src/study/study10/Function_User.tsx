import { useParams } from 'react-router'
import { users } from './users'

function FunctionUser() {
  // useParams: 경로 파라미터 (:id) 꺼내기 → 문자열이라 숫자로 바꾼다
  const { id } = useParams()
  const userId = Number(id)
  // 1 → 2로 바뀌어도 컴포넌트는 재사용되지만, 함수가 다시 실행되니 그냥 계산하면 따라간다
  const user = users.find((u) => u.id === userId)

  return user ? (
    <p>
      {userId}번 회원: {user.name}
    </p>
  ) : (
    <p>{userId}번 회원은 없습니다.</p>
  )
}

export default FunctionUser
