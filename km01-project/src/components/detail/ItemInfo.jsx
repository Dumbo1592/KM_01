import './ItemInfo.css'

// D01 상품 정보 · 담당 JS · 부모가 넘기는 이름은 유지
// 경로(러닝 용품 / 분류 / 상품명) · 대표 사진과 BEST 배지 · 브랜드 / 분류 · 상품명 · 평점 · 가격 · 추천 문장
// 아래 띠 · 러닝화는 RUN FIT(달리는 길 · 발밑 느낌 · 뒤꿈치 · 발 앞쪽), 의류·액세서리는 GEAR FIT(형태 · 특징 · 사이즈)
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemInfo({ 상품정보 }) {
  return (
    <section className="작업칸">
      <div><b>D01</b> <strong>상품 정보</strong> <code>ItemInfo.jsx</code></div>
      <p>경로 · 대표 사진 · 브랜드와 상품명 · 평점 · 가격 · RUN FIT / GEAR FIT</p>
    </section>
  )
}
