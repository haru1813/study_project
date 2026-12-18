import { Component } from 'react'

interface State {
  seconds: number
}

class ClassTimer extends Component<object, State> {
  state: State = { seconds: 0 }
  timerId = 0

  constructor(props: object) {
    super(props)
    console.log('[클래스형 타이머] constructor (created)')
  }

  componentDidMount() {
    console.log('[클래스형 타이머] componentDidMount - 타이머 시작')
    this.timerId = window.setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }))
    }, 1000)
  }

  componentWillUnmount() {
    console.log('[클래스형 타이머] componentWillUnmount - 타이머 정리')
    clearInterval(this.timerId)
  }

  render() {
    return <p>타이머: {this.state.seconds}초</p>
  }
}

export default ClassTimer
