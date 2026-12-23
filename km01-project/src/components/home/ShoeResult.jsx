import './ShoeResult.css'


// H04 추천 결과와 비교 · 담당 JS · 부모가 넘기는 이름은 유지
// 추천 상품 3개 · 일치 조건 · 전체 비교 · 상세 링크
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ShoeResult({ 선택조건, 상품목록 }) {
    const foot_fit = '넓은 발볼'
    const foot_free = '자유로운 착화감'
    const foot_cusion = '쿠션 많음'
    const foot_road = '로드'
    const star = 4.8
    const review = 128
  
  return (
    <section >
      
      <p className='shortlist_section'>03 / THE SHORTLIST</p>
      <h1 className='shortlist_title'>나에게 맞는 러닝화</h1>
      <p className=''>{foot_fit} · {foot_free} · {foot_cusion} · {foot_road}</p>
      <div className='first_option'></div>
        <div className='shortlist_box'>
          <div className='recommend_bar'>
            <p className='recommend_reason'>4 / 4 일치</p>
            <p className='recommend'>추천 01</p>
          </div>
            <img className='product_photo' src="" alt="" /> 
            <h3 className='product_name'>Glide 01</h3>
            <p>{foot_road} · {foot_cusion} · {foot_free}</p>
            <p>★{star} 리뷰 {review}개</p>
            <p>상품 상세 보기</p>
        </div>       
           
    </section>
  )
}
