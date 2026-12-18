import { Route, Routes } from 'react-router'
import Study from './study/Study'
import Study1 from './study/study1/Study1'
import Study2 from './study/study2/Study2'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Study />} />
      <Route path="/study1" element={<Study1 />} />
      <Route path="/study2" element={<Study2 />} />
    </Routes>
  )
}

export default App
