import { useParams } from 'react-router'
import NotFound from './NotFound'

function FunctionItem() {
  const { id = '' } = useParams()

  // 정규식 파라미터(:id(\d+))가 없다 → 컴포넌트에서 직접 검사
  if (!/^\d+$/.test(id)) return <NotFound />

  return <h3>{id}번 글</h3>
}

export default FunctionItem
