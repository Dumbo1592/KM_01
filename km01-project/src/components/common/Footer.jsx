import { Link } from "react-router-dom";
import "./Footer.css";

// C02 하단 안내 · 담당 PSY (12/26 화면은 WJ가 피그마 보고 만듦) · 부모가 넘기는 이름은 유지
// 피그마 Glide 01 상세 > 상품 정보부터 푸터까지 > Footer (1440 x 105)
//
// 구조
// 푸터 (어두운 띠, 화면 끝까지)
// └ 안 (.화면폭)
//   ├ 로고 : 야간 로고(흰 글자), 누르면 홈
//   └ 가이드버튼 : 입문 가이드 ↗ (연두 글자), 누르면 가이드 창 열기
//
// 가이드열기 : App에서 내려줌. 헤더 입문 가이드랑 같은 창을 염 (와이어프레임 C02 · C04)
export default function Footer({ 가이드열기 }) {
  return (
    <footer className="푸터">
      <div className="푸터__안 화면폭">
        <Link to="/" className="푸터__로고" aria-label="KM:01 홈으로">
          <img src="/images/logo/km01-night.svg" alt="KM:01" />
        </Link>
        <button type="button" className="푸터__가이드버튼" onClick={가이드열기}>
          입문 가이드 ↗
        </button>{" "}
        {/**/}
      </div>
    </footer>
  );
}
// 왜 야간 로고? → 푸터 바탕이 어두워서 흰 글자 로고가 맞음. 주간 · 야간 상관없이 같음 (피그마 홈 · 상세 다 같음) (AI 사용)
// 가이드버튼은 왜 button? → 다른 화면으로 가는 게 아니라 창을 여는 거라 Link 말고 button (AI 사용)
