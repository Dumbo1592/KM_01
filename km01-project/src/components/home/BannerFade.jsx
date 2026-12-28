// 메인 배너 글 서서히 바뀌기 · JS 기능 (MainBanner에서 따로 뺌, 12/28)
// 주간 글과 야간 글을 한 칸에 겹쳐 두고, 고른 쪽만 보이게 함 (CSS는 BannerJS.css)
// children : MainBanner가 넘기는 함수. 시간대를 넣으면 그 시간대의 제목 · 소제목 · 소개를 돌려줌
//            그래서 MainBanner 안의 PSY 코드(선택시간대 === "야간" ? …)를 그대로 쓸 수 있음
export default function BannerFade({ 선택시간대, children }) {
  return (
    <div className="배너글겹침">
      {["주간", "야간"].map((시간대) => (
        <div
          key={시간대}
          className={시간대 === 선택시간대 ? "배너글 배너글--보임" : "배너글"}
        >
          {children(시간대)}
        </div>
      ))}
    </div>
  );
}
