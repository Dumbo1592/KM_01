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
  장바구니열기,
  장바구니열림,
  장바구니닫기,
  담은수,
  선택시간대,
}) {
  const 주소 = useLocation();
  const [선택메뉴, set선택메뉴] = useState(
    주소.pathname.startsWith("/items") ? "용품메뉴" : "홈",
  );
  const [검색열림, set검색열림] = useState(false);
  // 주소가 바뀌면 선택 메뉴와 스크롤 위치를 맞춤 (AI 도움)
  useEffect(() => {
    // 페이지를 옮기면 열린 창 닫기
    set검색열림(false);
    장바구니닫기();

    if (주소.hash === "#shoe-finder") {
      set선택메뉴("러닝화찾기");

      const 이동위치 = document.getElementById("shoe-finder");

      if (이동위치) {
        이동위치.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      set선택메뉴(주소.pathname.startsWith("/items") ? "용품메뉴" : "홈");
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
  if (검색열림) 표시메뉴 = "검색";
  if (장바구니열림) 표시메뉴 = "장바구니";
  return (
    <header className={`헤더 ${야간헤더 ? "야간" : ""} ${홈 ? "헤더--홈" : ""}`}>
      <div className="헤더내용 화면폭">
        <Link
          to="/"
          onClick={() => {
            set선택메뉴("홈");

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
              set선택메뉴("홈");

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
            onClick={() => set선택메뉴("러닝화찾기")}
          >
            러닝화 찾기
          </Link>
          <Link
            to="/items"
            className={표시메뉴 === "용품메뉴" ? "현재메뉴" : ""}
            onClick={() => {
              set선택메뉴("용품메뉴");

              if (주소.pathname === "/items") {
                window.scrollTo(0, 0);
              }
            }}
          >
            러닝 용품
          </Link>
          <button
            className={표시메뉴 === "입문가이드" ? "현재메뉴" : ""}
            onClick={() => {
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
