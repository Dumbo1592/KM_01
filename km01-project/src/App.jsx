// 앱 뼈대와 경로 · 담당 WJ
// 가이드 창 열림 상태는 App에서 관리하고 Header · Footer · RunGuide에 내려준다
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/items.js";
import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";
import RunGuide from "./components/common/RunGuide.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListPage from "./pages/ListPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";

export default function App() {
  const [가이드열림, set가이드열림] = useState(false);

  function 가이드열기() {
    set가이드열림(true);
  }

  function 가이드닫기() {
    set가이드열림(false);
  }

  return (
    <div className="뼈대">
      {/* 개발용 이동 메뉴 · 최종 제출 전 삭제 */}
      <nav className="이동" aria-label="작업 화면 이동">
        <strong>km:01 / 작업 화면</strong>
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
          {/* 상품마다 상세 주소 하나씩 (/items/0, /items/1 ...) · 그 상품을 DetailPage에 바로 넘김 */}
          {items.map((상품) => (
            <Route key={상품.id} path={"/items/" + 상품.id} element={<DetailPage 상품정보={상품} />} />
          ))}
          {/* C04 확인용 임시 주소 · 창 구현 후 삭제 */}
          <Route path="/guide" element={<RunGuide 가이드닫기={가이드닫기} 상품목록={items} />} />
          <Route
            path="*"
            element={
              <p>
                없는 페이지예요. <Link to="/">홈으로</Link>
              </p>
            }
          />
        </Routes>
      </main>
      <Footer 가이드열기={가이드열기} />
      {가이드열림 && <RunGuide 가이드닫기={가이드닫기} 상품목록={items} />}
    </div>
  );
}
// 상세 주소를 왜 상품마다 만들지? → /items/:id 하나로 받으면 번호 읽는 useParams(수업 이상)가 필요함. Route + map은 수업 문법이라 이걸로 함 (AI 사용)
// 없는 번호(/items/99)는? → 맞는 Route가 없어서 맨 아래 path="*"로 감 → 없는 페이지 안내 (AI 사용)
