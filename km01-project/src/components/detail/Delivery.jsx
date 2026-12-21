import './Delivery.css'

// D05 바로가기 탭과 배송 · 담당 PSY · 부모가 넘기는 이름은 유지
// 바로가기 탭 3개(러닝화: AI 리뷰 요약 · 상품 정보 · 배송 / 의류·액세서리: 상품 정보 · 사용 팁 · 배송)
// 배송 및 반품 문구
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Delivery({ 상품정보 }) {
  return (
    <section className="작업칸">
      <div><b>D05</b> <strong>바로가기 탭 · 배송 및 반품</strong> <code>Delivery.jsx</code></div>
      <p>바로가기 탭 · 배송 및 반품 문구</p>
    </section>
  )
}
