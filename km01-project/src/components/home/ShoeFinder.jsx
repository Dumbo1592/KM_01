import './ShoeFinder.css'

// H03 러닝화 찾기 · 담당 SH · 부모가 넘기는 이름은 유지
// 신발 그림 · 질문 4개 · 선택 설명 · 초기화 · 결과 보기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ShoeFinder({ 선택조건, 조건변경, 초기화 }) {
  return (
    <section className="작업칸">
      <div><b>H03</b> <strong>러닝화 찾기</strong> <code>ShoeFinder.jsx</code></div>
      <p>신발 그림 · 질문 4개 · 선택 설명 · 초기화 · 결과 보기</p>
    </section>
  )
}
