// 홈 페이지 · 담당 WJ
// 선택시간대(H01 · H02 · H05)와 선택조건(H03 · H04)을 이 페이지 한 곳에서 관리한다
import { useState } from "react";
import { items } from "../data/items.js";
// 아래는 아직 빈 파일이라 불러오면 화면 오류가 난다
// 담당자가 export default 함수를 만든 뒤 주석을 풀어 연결
// import MainBanner from "../components/home/MainBanner.jsx"; // H01 · PSY
// import DayNightList from "../components/home/DayNightList.jsx"; // H02 · MJ
// import ShoeFinder from "../components/home/ShoeFinder.jsx"; // H03 · SH
// import ShoeResult from "../components/home/ShoeResult.jsx"; // H04 · JS
// import StarterGear from "../components/home/StarterGear.jsx"; // H05 · WJ

// 네 질문 모두 '모름' = 빈 문자열
const 빈조건 = { 노면: "", 쿠션: "", 발너비: "", 뒤꿈치: "" };

export default function HomePage() {
  const [선택시간대, set선택시간대] = useState("주간");
  const [선택조건, set선택조건] = useState(빈조건);

  // 시간대 한 값(주간 · 야간)을 받아 바꾼다
  function 시간대변경(시간대) {
    set선택시간대(시간대);
  }

  // 항목 하나만 바꾸고 나머지 세 조건은 그대로 둔다
  function 조건변경(항목, 값) {
    set선택조건({ ...선택조건, [항목]: 값 });
  }

  function 초기화() {
    set선택조건(빈조건);
  }

  return (
    <>
      {/* <MainBanner 선택시간대={선택시간대} 시간대변경={시간대변경} /> */}
      {/* <DayNightList 선택시간대={선택시간대} 상품목록={items} /> */}
      {/* <ShoeFinder 선택조건={선택조건} 조건변경={조건변경} 초기화={초기화} /> */}
      {/* <ShoeResult 선택조건={선택조건} 상품목록={items} /> */}
      {/* <StarterGear 선택시간대={선택시간대} 상품목록={items} /> */}
    </>
  );
}
