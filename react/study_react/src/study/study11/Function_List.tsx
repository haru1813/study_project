import { useSearchParams } from 'react-router'

function FunctionList() {
  // useSearchParams: ?page=3 읽기 / 바꾸기 (useState처럼 [값, 바꾸는 함수])
  const [searchParams, setSearchParams] = useSearchParams()
  // 쿼리 값은 문자열 (없으면 null → 1)
  const page = Number(searchParams.get('page') ?? 1)

  function goPage(page: number) {
    // 경로는 그대로, 쿼리만 바꾼다
    setSearchParams({ page: String(page) })
  }

  return (
    <>
      <h3>목록 (쿼리스트링)</h3>
      <p>{page} 페이지</p>
      <button disabled={page <= 1} onClick={() => goPage(page - 1)}>
        이전
      </button>
      <button onClick={() => goPage(page + 1)}>다음</button>
    </>
  )
}

export default FunctionList
