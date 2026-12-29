// 앱 뼈대와 경로, 담당 WJ
// 가이드 창, 장바구니, 시간대 상태는 App에서 관리하고 필요한 곳에 내려줌
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { items } from "./data/items.js";
import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";
import RunGuide from "./components/common/RunGuide.jsx";
import CartPanel from "./components/common/CartPanel.jsx";
import GearMenu from "./components/common/GearMenu.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListPage from "./pages/ListPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";

// 장바구니 저장 이름, 새로고침해도 남게 localStorage에 둠 (Day34 Todo 방식)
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
  // 오늘 하루 보지 않기를 고른 날이면 처음에 띄우지 않음 (12/28 SH)
  // 저장한 날짜와 오늘 날짜를 비교 → 날짜가 바뀌면 다시 뜸
  const [가이드열림, set가이드열림] = useState(
    window.location.pathname === "/" &&     // 추가 : 홈으로 들어왔을 때만 (12/29 JS)
    localStorage.getItem("가이드안보는날") !== new Date().toDateString(),
  );
  // 검색열림을 Header에서 옮겨 옴 : 창이 열리면 배너 5초 타이머를 멈추려고 (12/28 JS)
  const [검색열림,set검색열림] = useState(false);
  const [상품메뉴열림, set상품메뉴열림] = useState(false);
  // 입문 가이드는 빼고 셈 : 가이드가 떠 있어도 배너 5초 전환은 계속 (12/28 SH)
  const 창열림 = 장바구니열림 || 검색열림 || 상품메뉴열림

  // 장바구니, 상품 메뉴, 가이드 창은 position: fixed라 옆으로 가도 안 따라옴 (12/29 WJ)
  // 옆으로 간 만큼을 css 변수 --가로이동에 넣어서 같이 움직이게 함
  useEffect(() => {
    function 가로이동저장() {
      document.documentElement.style.setProperty("--가로이동", -window.scrollX + "px");
    }
    window.addEventListener("scroll", 가로이동저장);
    return () => window.removeEventListener("scroll", 가로이동저장);
  }, []);

  // 상품 메뉴 (Gear Index), 담당 WJ (12/28)
  // 헤더 러닝 용품 버튼 : 닫혀 있으면 열고, 열려 있으면 닫음 (장바구니 버튼이랑 같은 방식)
  // 메뉴가 열리면 장바구니는 닫음 (검색은 헤더에서 닫음). 둘이 같은 자리에 겹쳐서 하나만 열리게
  function 상품메뉴열기() {
    set장바구니열림(false);
    set상품메뉴열림(!상품메뉴열림);
  }

  function 상품메뉴닫기() {
    set상품메뉴열림(false);
  }

  function 가이드열기() {
    set상품메뉴열림(false);   // 입문 가이드 열 때 상품 메뉴 닫음 (12/28)
    set가이드열림(true);
  }

  function 가이드닫기() {
    set가이드열림(false);
  }

  // 장바구니 (X02), 담당 WJ
  // 담은목록 한 칸 : { 상품번호, 옵션, 수량 }

  // 담은목록이 바뀔 때마다 저장
  useEffect(() => {
    localStorage.setItem(장바구니저장이름, JSON.stringify(담은목록));
  }, [담은목록]);

  // 헤더 장바구니 버튼 : 닫혀 있으면 열고, 열려 있으면 닫음 (닫기 버튼 안 눌러도 됨, 12/28)
  function 장바구니열기() {
    set상품메뉴열림(false);   // 상품 메뉴랑 겹치지 않게 닫음 (12/28)
    set장바구니열림(!장바구니열림);
  }

  function 장바구니닫기() {
    set장바구니열림(false);
  }

  // 담기 : 상세 '장바구니에 담기' 버튼에서 부름 (App에서 DetailPage 거쳐 ItemInfo로, 12/27 연결)
  // 1. 누구를? 담으려는 상품 (상품번호 + 옵션)
  // 2. 무엇을? 같은 상품, 같은 옵션이 이미 있으면 수량 +1, 없으면 새 줄 추가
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
    set상품메뉴열림(false);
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
  // 전체 삭제 : 한 번 물어보고, 확인을 누르면 빈 목록으로 (12/28 JS)
  function 전체지우기() {
    if (window.confirm("장바구니를 모두 비울까요?")) {
      set담은목록([]);
    }
  }

  // 헤더 장바구니 숫자 : 줄 수가 아니라 수량을 다 더한 값 (같은 상품 2개면 2)
  let 전체수량 = 0;
  담은목록.map((담은것) => {
    전체수량 = 전체수량 + 담은것.수량;
  });

  return (
    <>
      <Header
        가이드열기={가이드열기}
        가이드열림={가이드열림} // 입문 가이드 밑줄 표시용 (12/28 JS)
        장바구니열기={장바구니열기}
        장바구니열림={장바구니열림}
        장바구니닫기={장바구니닫기}
        담은수={전체수량}
        선택시간대={선택시간대}
        검색열림={검색열림} // 검색 상태를 Header로 내려줌 (12/28 JS)
        set검색열림={set검색열림}
        상품메뉴열기={상품메뉴열기}
        상품메뉴열림={상품메뉴열림}
        상품메뉴닫기={상품메뉴닫기}
      />
      {/* 장바구니 : 헤더 바로 아래에서 열림 */}
      {장바구니열림 && (
        <CartPanel
          담은목록={담은목록}
          수량바꾸기={수량바꾸기}
          상품지우기={상품지우기}
          장바구니닫기={장바구니닫기}
          전체지우기={전체지우기} // 장바구니 전체 삭제 (12/28 JS)
        />
      )}
      {/* 상품 메뉴 : 장바구니랑 같은 자리 (헤더 바로 아래) */}
      {상품메뉴열림 && <GearMenu 상품메뉴닫기={상품메뉴닫기} />}
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage 선택시간대={선택시간대} 시간대변경={시간대변경} 창열림={창열림} />
            }
          />
          <Route path="/items" element={<ListPage />} />
          {/* 상품마다 상세 주소 하나씩 (/items/0, /items/1 ...), 그 상품을 DetailPage에 바로 넘김 */}
          {items.map((상품) => (
            <Route
              key={상품.id}
              path={"/items/" + 상품.id}
              // key : 상세에서 다른 상세로 넘어가면 고른 사이즈 · 너비 · 탭을 처음으로 (12/29)
              element={<DetailPage key={상품.id} 상품정보={상품} 장바구니담기={장바구니담기} />}
            />
          ))}
          {/* 없는 페이지 : 피그마 404 없는 페이지 프레임 (1080-4395) 시안대로 (12/27)
              와이어프레임 D01 '없으면 목록 복귀를 안내' 보고 전체 보기 버튼 둠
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
    </>
  );
}
// /items/:id를 하나로 받으면 번호 읽는 useParams가 필요함. 수업 문법으로 가능하다고 판단해서 AI쪽에 방법 맡겨서 따로 수정 (상품마다 Route를 map으로 만듦)
// 없는 번호(/items/99)인 경우 오류 페이지로 이동시켜야 됨. 맞는 Route가 없으면 맨 아래 path="*"(없는 페이지)로 감
// 수량이 1이면? − 버튼은 안 눌리게(disabled) 하고 지우기는 오른쪽 위 삭제 버튼으로 따로 둠. 수량바꾸기의 1 밑 막기는 혹시 몰라 남겨 둠
// <> </> 는? 개발용 메뉴 지우고(12/27) 감쌀 태그가 필요 없어서 빈 묶음으로 둠. 화면엔 태그 안 생김
// { ...담은것, 수량: ... } 는? 담은것을 복사하고 수량만 바꾼 새 칸. state는 직접 안 고치고 새로 만들어 넣음
