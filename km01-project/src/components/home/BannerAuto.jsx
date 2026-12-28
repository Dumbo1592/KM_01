import "./BannerJS.css";
import { useState, useEffect } from "react";
// 메인 배너 자동 전환 · JS 기능 (MainBanner에서 따로 뺌, 12/28)
// 화면에는 아무것도 그리지 않고 (return null) 시간만 재서 주간 ↔ 야간을 바꿈
//  · 맨 위에 있을 때만 5초마다 주간 ↔ 야간
//  · 검색 · 장바구니 · 상품 메뉴 창이 열려 있으면 멈춤 (창열림) · 입문 가이드는 멈추지 않음
//  · 홈을 떠날 때 주간으로 되돌려 둠 → 돌아오면 항상 주간부터
export default function BannerAuto({ 선택시간대, 시간대변경, 창열림 }) {
  // 화면이 맨 위에 있는지
  const [맨위, set맨위] = useState(true);

  useEffect(() => {
    const 스크롤확인 = () => set맨위(window.scrollY < 50);

    스크롤확인();
    window.addEventListener("scroll", 스크롤확인);
    return () => window.removeEventListener("scroll", 스크롤확인);
  }, []);

  // 맨 위에 있을 때만 5초마다 주간 ↔ 야간 · 창이 열려 있으면 멈춤
  useEffect(() => {
    if (!맨위 || 창열림) return;

    const 타이머 = setTimeout(() => {
      시간대변경(선택시간대 === "주간" ? "야간" : "주간");
    }, 5000);

    return () => clearTimeout(타이머);
  }, [선택시간대, 맨위, 창열림]);

  // 홈을 떠날 때 주간으로 되돌려 둠
  useEffect(() => {
    return () => 시간대변경("주간");
  }, []);

  return null;
}
