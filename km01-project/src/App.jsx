// 앱 뼈대와 경로 · 담당 WJ
// 가이드 창 열림 상태는 App에서 관리하고 Header · Footer · RunGuide에 내려준다
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/items.js";
import HomePage from "./pages/HomePage.jsx";
// 아래는 아직 빈 파일이라 불러오면 화면 오류가 난다
// 담당자가 export default 함수를 만든 뒤 주석을 풀어 연결
// import Header from "./components/common/Header.jsx"; // C01 · PSY
// import Footer from "./components/common/Footer.jsx"; // C02 · PSY
// import RunGuide from "./components/common/RunGuide.jsx"; // C04 · PSY
// import ListPage from "./pages/ListPage.jsx"; // L01 · L02 · MJ
// import DetailPage from "./pages/DetailPage.jsx"; // D01 · JS

export default function App() {
  const [가이드열림, set가이드열림] = useState(false);

  function 가이드열기() {
    set가이드열림(true);
  }

  function 가이드닫기() {
    set가이드열림(false);
  }

  return (
    <>
      {/* <Header 가이드열기={가이드열기} /> */}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* <Route path="/items" element={<ListPage />} /> */}
          {/* <Route path="/items/:id" element={<DetailPage />} /> */}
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
      {/* <Footer 가이드열기={가이드열기} /> */}
      {/* {가이드열림 && <RunGuide 가이드닫기={가이드닫기} 상품목록={items} />} */}
    </>
  );
}
