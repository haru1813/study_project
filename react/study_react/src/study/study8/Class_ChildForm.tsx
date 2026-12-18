import { Component } from 'react'

interface State {
  text: string
}

class ClassChildForm extends Component<object, State> {
  state: State = { text: '' }

  // 클래스형은 ref로 인스턴스 자체가 넘어가서 메서드가 전부 공개된다
  reset = () => {
    this.setState({ text: '' })
  }

  render() {
    return (
      <input
        value={this.state.text}
        onChange={(e) => this.setState({ text: e.target.value })}
        placeholder="자식 입력칸"
      />
    )
  }
}

export default ClassChildForm
