import './RunGuide.css'

// C04 입문 가이드 · 담당 PSY · 부모가 넘기는 이름은 유지
// 준비물 체크 · 상품 보기 · 닫기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function RunGuide({ 가이드닫기, 상품목록 }) {
  return (
    <section className="작업칸">
      <div><b>C04</b> <strong>입문 가이드</strong> <code>RunGuide.jsx</code></div>
      <p>준비물 체크 · 상품 보기 · 닫기</p>
    </section>
  )
}
