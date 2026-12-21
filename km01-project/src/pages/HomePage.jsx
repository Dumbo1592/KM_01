// 홈 페이지 · 상태 연결 담당 WJ (통합환경) · 선택시간대는 H01(PSY), 선택조건은 H03(SH)과 맞춘다
import { items } from '../data/items.js'
import MainBanner from '../components/home/MainBanner.jsx'
import DayNightList from '../components/home/DayNightList.jsx'
import ShoeFinder from '../components/home/ShoeFinder.jsx'
import ShoeResult from '../components/home/ShoeResult.jsx'
import StarterGear from '../components/home/StarterGear.jsx'

export default function HomePage() {
  // 공통 상태와 변경 함수는 담당자가 작성
  const 선택시간대 = undefined
  const 시간대변경 = undefined
  const 선택조건 = undefined
  const 조건변경 = undefined
  const 초기화 = undefined

  return (
    <>
      <MainBanner 선택시간대={선택시간대} 시간대변경={시간대변경} />
      <DayNightList 선택시간대={선택시간대} 상품목록={items} />
      <ShoeFinder 선택조건={선택조건} 조건변경={조건변경} 초기화={초기화} />
      <ShoeResult 선택조건={선택조건} 상품목록={items} />
      <StarterGear 선택시간대={선택시간대} 상품목록={items} />
    </>
  )
}
