import './Header.css'

// C01 상단 메뉴 · 담당 PSY · 부모가 넘기는 이름은 유지
// 로고 · 홈 · 러닝화 찾기 · 러닝 용품 · 입문 가이드 · 검색 · 장바구니(0)
// 검색과 장바구니 동작은 3순위 선택 · 우선 화면만
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Header({ 가이드열기, 장바구니열기, 담은수 }) {
  return (
    <header className="작업칸">
      <div><b>C01</b> <strong>상단 메뉴</strong> <code>Header.jsx</code></div>
      <p>로고 · 홈 · 러닝화 찾기 · 러닝 용품 · 입문 가이드 · 검색 · 장바구니</p>
      {/* 이 부분 지우지 마세요 · WJ 장바구니 구현 */}
      <button type="button" onClick={장바구니열기}>장바구니 {담은수}</button>
    </header>
  )
}
