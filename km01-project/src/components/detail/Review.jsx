import './Review.css'

// D04 AI 리뷰 요약 · 사용 팁 · 담당 JS · 부모가 넘기는 이름은 유지
// 러닝화 · AI 리뷰 요약(평점 · 별 · 리뷰 수 · 시연용 예시 · 요약 · 좋았던 점 · 아쉬운 점)
// 의류·액세서리 · 사용 팁 문장
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Review({ 상품정보 }) {
  return (
    <section className="작업칸">
      <div><b>D04</b> <strong>AI 리뷰 요약 · 사용 팁</strong> <code>Review.jsx</code></div>
      <p>러닝화는 AI 리뷰 요약, 의류·액세서리는 사용 팁</p>
    </section>
  )
}
