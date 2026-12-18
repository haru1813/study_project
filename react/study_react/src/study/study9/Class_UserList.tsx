import { Component } from 'react'
import type { ReactNode } from 'react'
import type { User } from './user'

interface UserListProps {
  users: User[]
  // render props: "user를 줄 테니 어떻게 그릴지 함수로 알려 줘" (범위 슬롯)
  renderUser?: (user: User) => ReactNode
}

class ClassUserList extends Component<UserListProps> {
  render() {
    const { users, renderUser } = this.props

    return (
      <ul>
        {users.map((user) => (
          <li key={user.id}>{renderUser ? renderUser(user) : user.name}</li>
        ))}
      </ul>
    )
  }
}

export default ClassUserList
