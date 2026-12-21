import './Footer.css'

// C02 하단 안내 · 담당 PSY · 부모가 넘기는 이름은 유지
// 로고 · 시연 안내 문구 · 입문 가이드
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Footer({ 가이드열기 }) {
  return (
    <footer className="작업칸">
      <div><b>C02</b> <strong>하단 안내</strong> <code>Footer.jsx</code></div>
      <p>로고 · 시연 안내 문구 · 입문 가이드</p>
    </footer>
  )
}
