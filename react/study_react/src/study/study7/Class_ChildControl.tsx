import { Component } from 'react'
import styles from './Study7.module.css'

// emit 대신 부모가 함수를 props로 내려준다 (이름은 보통 on으로 시작)
interface ChildControlProps {
  onIncrease: (step: number) => void
  onSendMessage: (text: string) => void
}

interface State {
  text: string
}

class ClassChildControl extends Component<ChildControlProps, State> {
  state: State = { text: '' }

  send = () => {
    this.props.onSendMessage(this.state.text) // 부모의 함수를 호출 = emit
    this.setState({ text: '' })
  }

  render() {
    return (
      <div className={styles.controlCard}>
        <button onClick={() => this.props.onIncrease(1)}>+1 보내기</button>
        <button onClick={() => this.props.onIncrease(10)}>+10 보내기</button>
        <br />
        <input
          value={this.state.text}
          onChange={(e) => this.setState({ text: e.target.value })}
          placeholder="부모에게 보낼 메시지"
        />
        <button onClick={this.send}>보내기</button>
      </div>
    )
  }
}

export default ClassChildControl
