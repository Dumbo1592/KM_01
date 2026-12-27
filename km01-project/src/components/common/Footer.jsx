import { Link } from "react-router-dom";
import "./Footer.css";

// C02 하단 안내 · 담당 PSY (화면은 WJ가 피그마 보고 만듦 12/26, 12/27 새 시안으로 바꿈) · 부모가 넘기는 이름은 유지
// 피그마 404 · 없는 페이지 > 푸터 (1440 x 273) · 아래 칸은 Footer / 사업자 정보와 고객센터 · 공통 (1312 x 148)
// 사업자 정보 글자는 피그마 예시 그대로 (12/27 WJ 결정)
//
// 구조
// 푸터 (어두운 띠, 화면 끝까지)
// └ 안 (.화면폭)
//   ├ 윗줄 : 로고(누르면 홈) ··· 입문 가이드(누르면 가이드 창) + 아래 선
//   ├ 정보줄
//   │ ├ 사업자 정보 : ■ 제목 · 상호 | 대표자 | 사업자등록번호 · 통신판매업 신고번호 | 주소
//   │ └ 고객센터 : ■ 제목 · 이메일 · 운영 시간
//   └ 아랫줄 : 위 선 + © KM:01 / RUN AT YOUR OWN PACE
//
// 가이드열기 : App에서 내려줌. 헤더 입문 가이드랑 같은 창을 염 (와이어프레임 C02 · C04)
export default function Footer({ 가이드열기 }) {
  return (
    <footer className="푸터">
      <div className="푸터__안 화면폭">
        <div className="푸터__윗줄">
          <Link to="/" className="푸터__로고" aria-label="KM:01 홈으로">
            <img src="/images/logo/km01-night.svg" alt="KM:01" />
          </Link>
          <button type="button" className="푸터__가이드버튼" onClick={가이드열기}>
            입문 가이드
          </button>{" "}
          {/**/}
        </div>

        <div className="푸터__정보줄">
          <section className="푸터__정보칸">
            <h2 className="푸터__정보제목">사업자 정보</h2>
            <p className="푸터__정보글">
              상호 KM:01<span className="푸터__나눔">|</span>대표자 홍길동<span className="푸터__나눔">|</span>사업자등록번호 000-00-00000
            </p>
            <p className="푸터__정보글">
              통신판매업 신고번호 제0000-서울중구-0000호<span className="푸터__나눔">|</span>주소 서울특별시 중구 러닝로 01
            </p>
          </section>

          <section className="푸터__정보칸 푸터__정보칸--고객센터">
            <h2 className="푸터__정보제목">고객센터</h2>
            <p className="푸터__메일">support@km01.example</p>
            <p className="푸터__정보글">평일 10:00–17:00 / 주말·공휴일 휴무</p>
          </section>
        </div>

        <p className="푸터__아랫줄">{"© KM:01   /   RUN AT YOUR OWN PACE"}</p>
      </div>
    </footer>
  );
}
// 왜 야간 로고? → 푸터 바탕이 어두워서 흰 글자 로고가 맞음. 주간 · 야간 상관없이 같음 (피그마 홈 · 상세 다 같음) (AI 사용)
// 가이드버튼은 왜 button? → 다른 화면으로 가는 게 아니라 창을 여는 거라 Link 말고 button (AI 사용)
// 나눔(|)을 왜 span으로? → 글자 사이 간격이랑 색만 따로 주려고. 글자는 그대로 이어짐 (AI 사용)
// 아랫줄 글자를 왜 {"..."} 로 감쌌지? → / 양옆 3칸이 코드 정리(포맷)할 때 한 칸으로 줄어들지 않게 (팀 라벨 띄어쓰기 통일) (AI 사용)
// 정보제목이 왜 h2? → 화면 읽기 프로그램이 사업자 정보 · 고객센터를 구역 제목으로 읽음 (AI 사용)
