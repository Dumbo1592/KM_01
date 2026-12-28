// C01 상단 메뉴 · 담당 PSY · 부모가 넘기는 이름은 유지
// 로고 · 홈 · 러닝화 찾기 · 러닝 용품 · 입문 가이드 · 검색 · 장바구니(0)
// 검색과 장바구니 동작은 3순위 선택 · 우선 화면만
// 아래 작업칸 표시를 담당 화면으로 교체
import "./Header.css";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import SearchPanel from "./SearchPanel.jsx";

export default function Header({
  가이드열기,
  가이드열림, // 입문 가이드 밑줄 표시용 (12/28 JS)
  장바구니열기,
  장바구니열림,
  장바구니닫기,
  담은수,
  선택시간대,
  검색열림, // App에서 받음 : 배너 타이머를 멈추려고 옮김 (12/28 JS)
  set검색열림,
  // WJ 추가 (12/28) : 상품 메뉴(Gear Index) 열기, 열림, 닫기. App에서 받음
  상품메뉴열기,
  상품메뉴열림,
  상품메뉴닫기,
}) {
  const 주소 = useLocation();
  const [선택메뉴, set선택메뉴] = useState(
    주소.pathname.startsWith("/items") ? "상품메뉴" : "홈", // WJ 수정 (12/28) : 용품메뉴를 상품메뉴로 이름 맞춤
  );
  // 주소가 바뀌면 선택 메뉴와 스크롤 위치를 맞춤 (AI 도움)
  useEffect(() => {
    // 페이지를 옮기면 열린 창 닫기
    set검색열림(false);
    장바구니닫기();
    상품메뉴닫기(); // WJ 추가 (12/28) : 상품 메뉴도 같이 닫기

    if (주소.hash === "#shoe-finder") {
      set선택메뉴("러닝화찾기");

      const 이동위치 = document.getElementById("shoe-finder");

      if (이동위치) {
        이동위치.scrollIntoView({ behavior: "smooth" });
      }
      // 이동한 뒤 주소에서 #shoe-finder를 지움 (12/28 SH)
      // 남아 있으면 새로고침 · 다시 열 때 누르지 않아도 러닝화 찾기로 내려감
      window.history.replaceState(window.history.state, "", "/");
    } else {
      set선택메뉴(주소.pathname.startsWith("/items") ? "상품메뉴" : "홈"); // WJ 수정 (12/28) : 이름 맞춤
    }
  }, [주소]);
  // 페이지 이동 시 화면 맨 위로 이동
  useEffect(() => {
    if (주소.hash === "") {
      window.scrollTo(0, 0);
    }
  }, [주소.pathname, 주소.hash]);
  const 홈 = 주소.pathname === "/";
  const 야간헤더 = 선택시간대 === "야간" && 홈;
  let 표시메뉴 = 선택메뉴;
  if (상품메뉴열림) 표시메뉴 = "상품메뉴"; // WJ 추가 (12/28) : 상품 메뉴 열렸을 때 밑줄
  if (검색열림) 표시메뉴 = "검색";
  if (장바구니열림) 표시메뉴 = "장바구니";
  if (가이드열림) 표시메뉴 = "입문가이드"; // 가이드가 열렸을 때 밑줄 (12/28 JS)
  return (
    <header className={`헤더 ${야간헤더 ? "야간" : ""} ${홈 ? "헤더--홈" : ""}`}>
      <div className="헤더내용 화면폭">
        <Link
          to="/"
          onClick={() => {
            if (주소.pathname === "/" && 주소.hash === "") {
              window.scrollTo(0, 0);
            }
          }}
        >
          <span className="로고칸">
            <img
              className={야간헤더 ? "로고" : "로고 로고--보임"}
              src="/images/logo/km01-day.svg"
              alt="KM:01 로고"
            />
            <img
              className={야간헤더 ? "로고 로고--보임" : "로고"}
              src="/images/logo/km01-night.svg"
              alt=""
            />
          </span>
        </Link>

        <nav className="메뉴">
          <Link
            to="/"
            className={표시메뉴 === "홈" ? "현재메뉴" : ""}
            onClick={() => {
              if (주소.pathname === "/" && 주소.hash === "") {
                window.scrollTo(0, 0);
              }
            }}
          >
            홈
          </Link>
          <Link
            to="/#shoe-finder"
            className={표시메뉴 === "러닝화찾기" ? "현재메뉴" : ""}
            >
            러닝화 찾기
          </Link>
          {/* WJ 수정 (12/28) : 러닝 용품은 페이지 이동 대신 Gear Index 메뉴 열고 닫기
              누르면 열리고 한 번 더 누르면 닫힘 (장바구니 버튼이랑 같은 방식, App에서 관리)
              검색창이 열려 있으면 닫음 (장바구니는 App에서 닫음) */}
          <button
            type="button"
            className={표시메뉴 === "상품메뉴" ? "현재메뉴" : ""}
            onClick={() => {
              set검색열림(false);
              상품메뉴열기();
            }}
          >
            러닝 용품
          </button>
          <button
            className={표시메뉴 === "입문가이드" ? "현재메뉴" : ""}
            onClick={() => {
              // 가이드를 열 때 검색과 장바구니를 닫음 (12/28 JS)
              set검색열림(false);
              장바구니닫기();
              가이드열기();
            }}
          >
            입문가이드
          </button>
        </nav>
        <div className="우측메뉴">
          <button
            type="button"
            className={표시메뉴 === "검색" ? "검색 현재메뉴" : "검색"}
            onClick={() => {
              장바구니닫기();
              상품메뉴닫기(); // WJ 추가 (12/28)
              set검색열림(!검색열림);
            }}
          >
            검색
          </button>
          {/* 이 부분 지우지 마세요 · WJ 장바구니 구현 */}
          <button
            type="button"
            className={표시메뉴 === "장바구니" ? "장바구니버튼 현재메뉴" : "장바구니버튼"}
            onClick={() => {
              set검색열림(false);
              장바구니열기();
            }}
          >
            장바구니 <span className="장바구니수량">{담은수}</span>
          </button>
        </div>
      </div>
      {검색열림 && <SearchPanel 검색닫기={() => set검색열림(false)} />}
    </header>
  );
}
