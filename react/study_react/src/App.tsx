import { Route, Routes } from 'react-router'
import Study from './study/Study'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Study />} />
    </Routes>
  )
}

export default App
