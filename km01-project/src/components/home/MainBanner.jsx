import "./MainBanner.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react"; // (JS 기능) 자동 전환에 씀
// H01 메인 배너 · 담당 PSY · 부모가 넘기는 이름은 유지
// 배경 사진 · 제목 · 설명 · 이동 버튼 · 주간과 야간 전환
// PSY 코드(12/26 · 12/28)를 바탕으로 JS가 추가한 기능을 다시 얹음 (12/28)
//  · JS 기능 : 5초 자동 전환, 창 열리면 멈춤, 홈 떠나면 주간으로, 글·사진 서서히 바뀜, 연두 판 이동
export default function MainBanner({ 선택시간대, 시간대변경, 창열림 }) {
  // (JS 기능) 화면이 맨 위에 있는지
  const [맨위, set맨위] = useState(true);

  useEffect(() => {
    const 스크롤확인 = () => set맨위(window.scrollY < 50);

    스크롤확인();
    window.addEventListener("scroll", 스크롤확인);
    return () => window.removeEventListener("scroll", 스크롤확인);
  }, []);

  // (JS 기능) 맨 위에 있을 때만 5초마다 주간 ↔ 야간 · 검색·장바구니 창이 열려 있으면 멈춤
  useEffect(() => {
    if (!맨위 || 창열림) return;

    const 타이머 = setTimeout(() => {
      시간대변경(선택시간대 === "주간" ? "야간" : "주간");
    }, 5000);

    return () => clearTimeout(타이머);
  }, [선택시간대, 맨위, 창열림]);

  // (JS 기능) 홈을 떠날 때 주간으로 되돌려 둠 → 돌아오면 항상 주간부터
  useEffect(() => {
    return () => 시간대변경("주간");
  }, []);

  return (
    <section
      className={선택시간대 === "야간" ? "main-banner 야간" : "main-banner"}
    >
      <div className="배너내용 화면폭">
        <div className="main">
          <span className="상단">
            <span className="라네모"></span>
            THE FIRST RUN CLUB
          </span>
          <span className="페이지번호">
            {선택시간대 === "야간" ? "02 / 02" : "01 / 02"}
          </span>
          {/* (JS 기능) 주간 글과 야간 글을 겹쳐 두고, 고른 쪽만 서서히 보이게 함
              안의 제목 · 소제목 · 소개는 PSY 코드 그대로 (선택시간대 자리에 시간대) */}
          <div className="배너글겹침">
            {["주간", "야간"].map((시간대) => (
              <div
                key={시간대}
                className={시간대 === 선택시간대 ? "배너글 배너글--보임" : "배너글"}
              >
                <h1 className="h1">
                  {시간대 === "야간" ? "NIGHT RUN" : "DAY RUN"}
                </h1>
                <h2>
                  {시간대 === "야간"
                    ? "해가 져도, 내 페이스로"
                    : "첫 러닝, 내 페이스로"}
                </h2>
                <p className="소개">
                  {시간대 === "야간"
                    ? "어두운 길을 밝히는 조명과 반사 장비를 만나보세요"
                    : "햇살 아래 가볍게, 눈부심을 덜어줄 러닝 용품을 만나보세요."}
                </p>
              </div>
            ))}
          </div>
          <span className="하단">
            {선택시간대 === "야간"
              ? "02 / AFTER DARK EDITION"
              : "01 / DAYLIGHT EDITION"}
          </span>
          {/* 배너버튼줄 · 용품보기 : 두 버튼 위쪽 맞춤 (JS) */}
          <div className="배너버튼줄">
            <Link to="/#shoe-finder" className="버튼 러닝화찾기">
              내 러닝화 찾기 ↓
            </Link>
            <Link
              to={
                선택시간대 === "야간" ? "/items?time=night" : "/items?time=day"
              }
              className="버튼 버튼--강조 용품보기"
            >
              {선택시간대 === "야간" ? "야간 용품 보기" : "주간 용품 보기"}
            </Link>
          </div>
        </div>
        {/* 시간대선택--야간 : 연두 판을 NIGHT 쪽으로 옮김 (JS 기능) */}
        <div
          className={
            선택시간대 === "야간" ? "시간대선택 시간대선택--야간" : "시간대선택"
          }
        >
          <button
            className={
              선택시간대 === "주간" ? "버튼 버튼--강조 데이" : "버튼 데이"
            }
            onClick={() => 시간대변경("주간")}
          >
            <span>☀</span>
            <span>DAY</span>
          </button>
          <button
            className={
              선택시간대 === "야간" ? "버튼 버튼--강조 나이트" : "버튼 나이트"
            }
            onClick={() => 시간대변경("야간")}
          >
            <span>☾</span>
            <span>NIGHT</span>
          </button>
        </div>
      </div>
    </section>
  );
}
