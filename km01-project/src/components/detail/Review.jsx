import './Review.css'

// D04 AI 리뷰 요약 · 사용 팁 · 담당 JS · 부모가 넘기는 이름은 유지
// 러닝화 · AI 리뷰 요약(평점 · 별 · 리뷰 수 · 요약 · 아쉬운 점)
// 의류·액세서리 · 사용 팁 문장

const 별번호 = [1, 2, 3, 4, 5]

// 별 하나를 몇 % 채울지 · 4.9점이면 1~4번은 100, 5번은 90
function 채울비율(평점, 번호) {
  const 비율 = 평점 - (번호 - 1)
  if (비율 >= 1) return 100
  if (비율 <= 0) return 0
  return Math.round(비율 * 100)
}

export default function Review({ 상품정보 }) {
  // 의류 · 액세서리
  if (상품정보.category !== '러닝화') {
    return (
      <section className='review_tip' id="tip">
        <div className='review_tip_title'>
          <p>02   /   RUNNER NOTES</p>
          <h2>사용 팁</h2>
        </div>
        <p className='review_tip_text'>{상품정보.사용팁}</p>
      </section>
    )
  }

  // 러닝화
  return (
    <section className='review' id="review">
      <div className='review_card'>
        <div className='review_card_head'>
          <h2>AI 리뷰 요약</h2>
          <span>01   /   RUNNER NOTES</span>
        </div>

        <div className='review_card_body'>
          <p className='review_score'>
            {상품정보.평점}
            <span>/ 5</span>
          </p>

          <div className='review_star_box'>
            <div className='review_stars' aria-hidden='true'>
              {별번호.map((번호) => (
                <span key={번호} className='review_star'>
                  ★
                  <span
                    className='review_star_fill'
                    style={{ width: `${채울비율(상품정보.평점, 번호)}%` }}
                  >
                    ★
                  </span>
                </span>
              ))}
            </div>
            <p>리뷰 {상품정보.리뷰수}개</p>
          </div>
        </div>
      </div>

      <div className='review_text'>
        <p className='review_summary'>{상품정보.리뷰요약}</p>
        <p className='review_bad'>
          <b>아쉬운 점</b>
          <span>{상품정보.아쉬운점}</span>
        </p>
      </div>
    </section>
  )
}