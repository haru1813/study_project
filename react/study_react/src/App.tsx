import { Route, Routes } from 'react-router'
import Study from './study/Study'
import Study1 from './study/study1/Study1'
import Study2 from './study/study2/Study2'
import Study3 from './study/study3/Study3'
import Study4 from './study/study4/Study4'
import Study5 from './study/study5/Study5'
import Study6 from './study/study6/Study6'
import Study7 from './study/study7/Study7'
import Study8 from './study/study8/Study8'
import Study9 from './study/study9/Study9'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Study />} />
      <Route path="/study1" element={<Study1 />} />
      <Route path="/study2" element={<Study2 />} />
      <Route path="/study3" element={<Study3 />} />
      <Route path="/study4" element={<Study4 />} />
      <Route path="/study5" element={<Study5 />} />
      <Route path="/study6" element={<Study6 />} />
      <Route path="/study7" element={<Study7 />} />
      <Route path="/study8" element={<Study8 />} />
      <Route path="/study9" element={<Study9 />} />
)