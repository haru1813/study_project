import { Component } from 'react'
import { useParams } from 'react-router'
import { users } from './users'

interface Props {
  id?: string
}

class ClassUser extends Component<Props> {
  render() {
    const userId = Number(this.props.id)
    const user = users.find((u) => u.id === userId)

    return user ? (
      <p>
        {userId}번 회원: {user.name}
      </p>
    ) : (
      <p>{userId}번 회원은 없습니다.</p>
    )
  }
}

// 클래스형은 Hook(useParams)을 못 쓴다 → 함수형으로 감싸서 props로 넘겨준다
function ClassUserWithParams() {
  const { id } = useParams()
  return <ClassUser id={id} />
}

export default ClassUserWithParams
