import "./MainBanner.css";
import { Link } from "react-router-dom";
// JS가 추가한 기능은 따로 뺀 파일 (12/28) : 자동 전환, 글·사진 서서히 바뀜, 연두 판
import BannerAuto from "./BannerAuto.jsx";
import BannerFade from "./BannerFade.jsx";
// H01 메인 배너 · 담당 PSY · 부모가 넘기는 이름은 유지
// 배경 사진 · 제목 · 설명 · 이동 버튼 · 주간과 야간 전환
// 아래 작업칸 표시를 담당 화면으로 교체
export default function MainBanner({ 선택시간대, 시간대변경, 창열림 }) {
  return (
    <section
      className={선택시간대 === "야간" ? "main-banner 야간" : "main-banner"}
    >
      {/* (JS 기능) 5초 자동 전환 · 창 열리면 멈춤 · 홈 떠나면 주간으로 */}
      <BannerAuto
        선택시간대={선택시간대}
        시간대변경={시간대변경}
        창열림={창열림}
      />
      <div className="배너내용 화면폭">
        <div className="main">
          <span className="상단">
            <span className="라네모"></span>
            THE FIRST RUN CLUB
          </span>
          <span className="페이지번호">
            {선택시간대 === "야간" ? "02 / 02" : "01 / 02"}
          </span>
          {/* (JS 기능) 주간 글 · 야간 글을 겹쳐 두고 서서히 바뀌게 함. 안쪽은 PSY 코드 그대로 */}
          <BannerFade 선택시간대={선택시간대}>
            {(선택시간대) => (
              <>
          <h1 className="h1">
            {선택시간대 === "야간" ? "NIGHT RUN" : "DAY RUN"}
          </h1>
          <h2>
            {선택시간대 === "야간"
              ? "해가 져도, 내 페이스로."
              : "첫 러닝, 내 페이스로."}
          </h2>
          <p className="소개">
            {선택시간대 === "야간"
              ? "어두운 길을 밝히는 조명과 반사 장비를 만나보세요."
              : "햇살 아래 가볍게, 눈부심을 덜어 줄 러닝 용품을 만나보세요."}
          </p>
              </>
            )}
          </BannerFade>
          <span className="하단">
            {선택시간대 === "야간"
              ? "02  /  AFTER DARK EDITION"
              : "01  /  DAYLIGHT EDITION"}
          </span>
          <div>
            <Link to="/#shoe-finder" className="버튼 러닝화찾기">
              내 러닝화 찾기 ↓
            </Link>
            <Link
              to={
                선택시간대 === "야간" ? "/items?time=night" : "/items?time=day"
              }
              className="버튼 버튼--강조"
            >
              {선택시간대 === "야간" ? "야간 용품 보기" : "주간 용품 보기"}
            </Link>
          </div>
        </div>
        <div className="시간대선택">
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
