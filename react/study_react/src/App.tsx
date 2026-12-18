import { Route, Routes } from 'react-router'
import Study from './study/Study'
import Study1 from './study/study1/Study1'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Study />} />
      <Route path="/study1" element={<Study1 />} />
    </Routes>
  )
}

export default App
