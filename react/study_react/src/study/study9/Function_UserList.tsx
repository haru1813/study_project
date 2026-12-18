import type { ReactNode } from 'react'
import type { User } from './user'

interface UserListProps {
  users: User[]
  // render props: "user를 줄 테니 어떻게 그릴지 함수로 알려 줘" (범위 슬롯)
  renderUser?: (user: User) => ReactNode
}

function FunctionUserList({ users, renderUser }: UserListProps) {
  // 반복은 자식이 하고, 한 줄을 어떻게 보여 줄지는 부모가 정한다
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{renderUser ? renderUser(user) : user.name}</li>
      ))}
    </ul>
  )
}

export default FunctionUserList
