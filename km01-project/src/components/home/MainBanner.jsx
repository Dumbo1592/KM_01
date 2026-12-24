import "./MainBanner.css";

// H01 메인 배너 · 담당 PSY · 부모가 넘기는 이름은 유지
// 배경 사진 · 제목 · 설명 · 이동 버튼 · 주간과 야간 전환
// 아래 작업칸 표시를 담당 화면으로 교체
export default function MainBanner({ 선택시간대, 시간대변경 }) {
  return (
    <section className="main-banner">
      <div className="main">
        <span className="상단">
          <span className="라네모"></span>
          THE FIRST RUN CLUB
        </span>
        <h1 className="h1">DAY RUN</h1>
        <h2>첫 러닝, 내 페이스로!</h2>
        <p className="소개">
          햇살 아래 가볍게, 눈부심을 덜어줄 러닝 용품을 만나보세요.
        </p>
        <span className="하단">01 / DAYLIGHT EDITION</span>
        <div>
          <button className="버튼 러닝화찾기">내 러닝화 찾기 ↓</button>
          <button className="버튼 버튼--강조">주간 용품 보기</button>
        </div>
      </div>
      <div className="시간대선택">
        <button
          className={
            선택시간대 === "day" ? "버튼 버튼--강조 데이" : "버튼 데이"
          }
          onClick={() => 시간대변경("day")}
        >
          <span>☀</span>
          <span>DAY</span>
        </button>
        <button
          className={
            선택시간대 === "night" ? "버튼 버튼--강조 나이트" : "버튼 나이트"
          }
          onClick={() => 시간대변경("night")}
        >
          <span>☾</span>
          <span>NIGHT</span>
        </button>
      </div>
    </section>
  );
}
