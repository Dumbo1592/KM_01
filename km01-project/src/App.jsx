// 앱 뼈대와 경로 · 담당 WJ (통합환경)
import { Routes, Route, Link } from 'react-router-dom'
import Header from './components/common/Header.jsx'
import Footer from './components/common/Footer.jsx'
import RunGuide from './components/common/RunGuide.jsx'
import HomePage from './pages/HomePage.jsx'
import ListPage from './pages/ListPage.jsx'
import DetailPage from './pages/DetailPage.jsx'
import { items } from './data/items.js'

export default function App() {
  // C01과 C02에서 같은 C04 창을 열도록 연결할 자리
  const 가이드열기 = undefined
  const 가이드닫기 = undefined

  return (
    <div className="뼈대">
      {/* 개발용 이동 링크 · 실제 메뉴 연결 후 제거 */}
      <nav className="이동" aria-label="작업 화면 이동">
        <strong>km:01　/　작업 화면</strong>
        <Link to="/">홈</Link>
        <Link to="/items">상품 목록</Link>
        <Link to="/items/0">상품 상세</Link>
        <Link to="/guide">입문 가이드</Link>
      </nav>
      <Header 가이드열기={가이드열기} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/items" element={<ListPage />} />
          <Route path="/items/:id" element={<DetailPage />} />
          {/* C04 임시 확인용 주소 · 창 구현 후 제거 */}
          <Route path="/guide" element={<RunGuide 가이드닫기={가이드닫기} 상품목록={items} />} />
          <Route path="*" element={<Link to="/">홈으로</Link>} />
        </Routes>
      </main>
      <Footer 가이드열기={가이드열기} />
    </div>
  )
}
