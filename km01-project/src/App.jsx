// 앱 뼈대와 경로 · 담당 WJ
// 가이드 창 열림 상태는 App에서 관리하고 Header · Footer · RunGuide에 내려준다
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/items.js";
import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";
import RunGuide from "./components/common/RunGuide.jsx";
import CartPanel from "./components/common/CartPanel.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListPage from "./pages/ListPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";

// 장바구니 저장 이름 · 새로고침해도 남게 localStorage에 둠 (Day34 Todo 방식)
const 장바구니저장이름 = "km01-장바구니";

// 저장된 장바구니가 있으면 불러오고, 없거나 깨졌으면 빈 장바구니
function 장바구니불러오기() {
  try {
    const 저장된목록 = localStorage.getItem(장바구니저장이름);
    return 저장된목록 ? JSON.parse(저장된목록) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [선택시간대, set선택시간대] = useState("주간");
  const [장바구니열림, set장바구니열림] = useState(false);
  const [담은목록, set담은목록] = useState(장바구니불러오기);

  function 시간대변경(시간대) {
    set선택시간대(시간대);
  }
  const [가이드열림, set가이드열림] = useState(true);

  function 가이드열기() {
    set가이드열림(true);
  }

  function 가이드닫기() {
    set가이드열림(false);
  }

  // 장바구니 (X02) · 담당 WJ
  // 담은목록 한 칸 : { 상품번호, 옵션, 수량 }

  // 담은목록이 바뀔 때마다 저장
  useEffect(() => {
    localStorage.setItem(장바구니저장이름, JSON.stringify(담은목록));
  }, [담은목록]);

  function 장바구니열기() {
    set장바구니열림(true);
  }

  function 장바구니닫기() {
    set장바구니열림(false);
  }

  // 담기 : 상세 '장바구니에 담기' 버튼에서 부름 (App → DetailPage → ItemInfo, 12/27 연결)
  // 1. 누구를? 담으려는 상품 (상품번호 + 옵션)
  // 2. 무엇을? 같은 상품 · 같은 옵션이 이미 있으면 수량 +1, 없으면 새 줄 추가
  // 3. 어떻게? filter로 같은 줄이 있는지 보고, map으로 수량만 바꾼 새 목록을 만듦
  function 장바구니담기(상품번호, 옵션) {
    const 같은줄 = 담은목록.filter(
      (담은것) => 담은것.상품번호 === 상품번호 && 담은것.옵션 === 옵션,
    );
    if (같은줄.length > 0) {
      set담은목록(
        담은목록.map((담은것) =>
          담은것.상품번호 === 상품번호 && 담은것.옵션 === 옵션
            ? { ...담은것, 수량: 담은것.수량 + 1 }
            : 담은것,
        ),
      );
    } else {
      set담은목록([...담은목록, { 상품번호: 상품번호, 옵션: 옵션, 수량: 1 }]);
    }
    set장바구니열림(true);
  }

  // 수량 바꾸기 : − 는 -1, + 는 +1. 1보다 작아지면 1로 둠
  function 수량바꾸기(순서, 더할값) {
    set담은목록(
      담은목록.map((담은것, 지금순서) => {
        if (지금순서 !== 순서) {
          return 담은것;
        }
        const 새수량 = 담은것.수량 + 더할값;
        return { ...담은것, 수량: 새수량 < 1 ? 1 : 새수량 };
      }),
    );
  }

  // 상품 지우기 : 상품 줄 오른쪽 위 삭제 버튼. 그 순서 줄만 빼고 새 목록
  function 상품지우기(순서) {
    set담은목록(담은목록.filter((담은것, 지금순서) => 지금순서 !== 순서));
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
        {/* 헤더에 장바구니 버튼 붙기 전까지 확인용 */}
        <button type="button" onClick={장바구니열기}>
          장바구니 ({담은목록.length})
        </button>
        <button type="button" onClick={() => 장바구니담기(0, "일반 · 260 mm")}>
          0번 담기 (확인용)
        </button>
      </nav>
      <Header
        가이드열기={가이드열기}
        장바구니열기={장바구니열기}
        담은수={담은목록.length}
        선택시간대={선택시간대}
      />
      {/* 장바구니 : 헤더 바로 아래에서 열림 */}
      {장바구니열림 && (
        <CartPanel
          담은목록={담은목록}
          수량바꾸기={수량바꾸기}
          상품지우기={상품지우기}
          장바구니닫기={장바구니닫기}
        />
      )}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage 선택시간대={선택시간대} 시간대변경={시간대변경} />
            }
          />
          <Route path="/items" element={<ListPage />} />
          {/* 상품마다 상세 주소 하나씩 (/items/0, /items/1 ...) · 그 상품을 DetailPage에 바로 넘김 */}
          {items.map((상품) => (
            <Route
              key={상품.id}
              path={"/items/" + 상품.id}
              element={<DetailPage 상품정보={상품} 장바구니담기={장바구니담기} />}
            />
          ))}
          {/* C04 확인용 임시 주소 · 창 구현 후 삭제 */}
          <Route
            path="/guide"
            element={<RunGuide 가이드닫기={가이드닫기} 상품목록={items} />}
          />
          {/* 없는 페이지 : 피그마 KM:01 / 404 · 없는 페이지 (1080-4395) 시안대로 (12/27)
              와이어프레임 D01 '없으면 목록 복귀를 안내' → 전체 보기 버튼
              라벨은 {"..."}로 감쌈 : / 양옆 2칸(피그마)이 코드 정리할 때 한 칸으로 줄어들지 않게 */}
          <Route
            path="*"
            element={
              <section className="없는페이지 화면폭">
                <p className="없는페이지__라벨">{"404  /  NOT FOUND"}</p>
                <h1 className="없는페이지__글자">없는 페이지예요.</h1>
                <p className="없는페이지__설명">
                  주소가 잘못됐거나 지금은 없는 상품이에요.
                </p>
                <div className="없는페이지__버튼줄">
                  <Link to="/items" className="버튼 없는페이지__버튼 없는페이지__버튼--진하게">
                    러닝 용품 전체 보기
                  </Link>
                  <Link to="/" className="버튼 없는페이지__버튼">
                    홈으로
                  </Link>
                </div>
              </section>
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
// 수량이 1이면? → 화면에서 − 대신 휴지통이 나와서 상품지우기로 감. 수량바꾸기의 1 밑 막기는 혹시 몰라 남겨 둠 (AI 사용)
// { ...담은것, 수량: ... } 는? → 담은것을 복사하고 수량만 바꾼 새 칸. state는 직접 고치지 않고 새로 만들어 넣음 (AI 사용)
