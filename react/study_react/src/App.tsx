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
import Study10 from './study/study10/Study10'
import Study10Class from './study/study10/Class_Default'
import Study10ClassUser from './study/study10/Class_User'
import Study10Function from './study/study10/Function_Default'
import Study10FunctionUser from './study/study10/Function_User'
import Study11 from './study/study11/Function_Default'
import Study11List from './study/study11/Function_List'
import Study11MyPage from './study/study11/Function_MyPage'
import Study11Item from './study/study11/Function_Item'
import RequireAuth from './study/study11/RequireAuth'
import NotFound from './study/study11/NotFound'
import Study12 from './study/study12/Function_Default'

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
      {/* 중첩 라우트: Route 안에 Route → 부모 화면의 <Outlet />에 그려진다 */}
      <Route path="/study10" element={<Study10 />}>
        {/* 앞에 / 없음 → /study10/class */}
        <Route path="class" element={<Study10Class />}>
          {/* :id = 경로 파라미터 */}
          <Route path="user/:id" element={<Study10ClassUser />} />
        </Route>
        <Route path="function" element={<Study10Function />}>
          <Route path="user/:id" element={<Study10FunctionUser />} />
        </Route>
      </Route>
      <Route path="/study11" element={<Study11 />}>
        <Route path="list" element={<Study11List />} />
        {/* 가드: 막고 싶은 화면을 RequireAuth로 감싼다 (meta + beforeEach 대신) */}
        <Route
          path="mypage"
          element={
            <RequireAuth>
              <Study11MyPage />
            </RequireAuth>
          }
        />
        <Route path="item/:id" element={<Study11Item />} />
      </Route>
      <Route path="/study12" element={<Study12 />} />
      {/* 404: * 는 아무것도 안 맞을 때 (순서와 상관없이 가장 마지막에 고려된다) */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
