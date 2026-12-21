import './MainBanner.css'

// H01 메인 배너 · 담당 PSY · 부모가 넘기는 이름은 유지
// 배경 사진 · 제목 · 설명 · 이동 버튼 · 주간과 야간 전환
// 아래 작업칸 표시를 담당 화면으로 교체
export default function MainBanner({ 선택시간대, 시간대변경 }) {
  return (
    <section className="작업칸">
      <div><b>H01</b> <strong>메인 배너</strong> <code>MainBanner.jsx</code></div>
      <p>배경 사진 · 제목 · 설명 · 이동 버튼 · 주간과 야간 전환</p>
    </section>
  )
}
