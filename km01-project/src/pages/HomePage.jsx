// 홈 페이지, 담당 WJ
// 선택조건(H03, H04)은 이 페이지에서 관리, 선택시간대(H01, H02, H05)는 헤더도 써서 App에서 받아 옴
import { useState } from "react";
import { items } from "../data/items.js";
import MainBanner from "../components/home/MainBanner.jsx"; // H01 PSY
import DayNightList from "../components/home/DayNightList.jsx"; // H02 WJ
import ShoeFinder from "../components/home/ShoeFinder.jsx"; // H03 SH
import ShoeResult from "../components/home/ShoeResult.jsx"; // H04 JS
import StarterGear from "../components/home/StarterGear.jsx"; // H05 WJ

// 네 질문 모두 '모름' = 빈 문자열
const 빈조건 = { 노면: "", 쿠션: "", 발너비: "", 뒤꿈치: "" };
// 선택시간대,시간대변경 추가함-psy
// 창열림 추가 : MainBanner로 넘겨서 5초 타이머를 멈춤 (12/28 JS)
export default function HomePage({ 선택시간대, 시간대변경, 창열림 }) {
  const [선택조건, set선택조건] = useState(빈조건);

  // 항목 하나만 바꾸고 나머지 세 조건은 그대로 둔다
  function 조건변경(항목, 값) {
    set선택조건({ ...선택조건, [항목]: 값 });
  }

  function 초기화() {
    set선택조건(빈조건);
  }

  return (
    <>
      <MainBanner 선택시간대={선택시간대} 시간대변경={시간대변경} 창열림={창열림} />
      <DayNightList 선택시간대={선택시간대} 상품목록={items} />
      <ShoeFinder 선택조건={선택조건} 조건변경={조건변경} />
      <ShoeResult 선택조건={선택조건} 상품목록={items} />
      <StarterGear 선택시간대={선택시간대} 상품목록={items} />
    </>
  );
}
