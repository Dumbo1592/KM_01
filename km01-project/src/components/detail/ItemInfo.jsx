// D01 상품 정보 · 담당 JS · 부모가 넘기는 이름은 유지
// 경로(러닝 용품 / 분류 / 상품명) · 대표 사진과 BEST 배지 · 브랜드 / 분류 · 상품명 · 평점 · 가격 · 추천 문장
// 발 너비 · 사이즈 · 장바구니에 담기 버튼 포함
// 아래 띠 · 러닝화는 RUN FIT(달리는 길 · 발밑 느낌 · 뒤꿈치 · 발 앞쪽), 의류·액세서리는 GEAR FIT(형태 · 특징 · 사이즈)

import './ItemInfo.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'

// 데이터 값 → 화면에 보여 줄 말
const 너비이름 = { '딱 맞게': '일반', '여유 있게': '넓게' }
const 쿠션이름 = { '적당히': '적당한 쿠션', '푹신하게': '푹신한 쿠션' }
const 뒤꿈치이름 = { '자유롭게': '자유로운 착용감', '든든하게': '든든한 지지' }

// 장바구니담기 : App에서 DetailPage 거쳐 받음 · WJ 추가 (12/27)
export default function ItemInfo({ 상품정보, 장바구니담기 }) {
  const 상품 = 상품정보
  const [선택사이즈, set선택사이즈] = useState('')
  const [선택너비, set선택너비] = useState('딱 맞게')
  const [담기시도, set담기시도] = useState(false)
  const 사이즈필요 = 상품.사이즈.length > 0 && 선택사이즈 === ''

  // 아래 띠에 보여 줄 [이름, 값]
  const 러닝화 = 상품.category === '러닝화'
  const 띠목록 = 러닝화
    ? [
        ['달리는 길', 상품.노면],
        ['발밑 느낌', 쿠션이름[상품.쿠션]],
        ['뒤꿈치', 뒤꿈치이름[상품.뒤꿈치]],
        ['발 앞쪽', 상품.발너비.map((너비) => 너비이름[너비]).join(' · ')],
      ]
    : [
        ['형태', 상품.특징[0]],
        ['특징', 상품.특징[1]],
        ['사이즈', 상품.사이즈.length === 0 ? 'FREE' : 상품.사이즈.join(' / ')],
      ]

  const 담기클릭 = () => {
    if (사이즈필요) {
      set담기시도(true)
      return
    }
    // 장바구니에 담는 코드가 들어갈 자리
    // ↓ 장바구니 담기 연결 · WJ 추가 (12/27)
    // 옵션 글자 : 러닝화 '일반 · 260 mm' / 의류 · 액세서리 'M' / 사이즈 없으면 'FREE'
    let 옵션 = 'FREE'
    if (상품.발너비) {
      옵션 = 너비이름[선택너비] + ' · ' + 선택사이즈 + ' mm'
    } else if (선택사이즈 !== '') {
      옵션 = 선택사이즈
    }
    장바구니담기(상품.id, 옵션)
    // ↑ WJ 추가 끝
  }

  return (
    <section className='item_info'>
      <div className='detail_history'>
        <Link to='/items'>← 러닝 용품</Link><span>/</span>
        <Link to='/items'>{상품.category}</Link><span>/</span>
        <span>{상품.name}</span>
      </div>

      {/* id='option' : 옵션으로 돌아가기(ItemDetail) 버튼이 이 위치로 옴 · WJ 추가 (12/27) */}
      <div className='detail_box' id='option'>
        <div className='detail_photo_box'>
          <img className='detail_photo' src={상품.imageUrl} alt={상품.name} />
          {상품.배지 && <p className='best_tag'>{상품.배지}</p>}
          <p className='product_view'>01   /   PRODUCT VIEW</p>
        </div>

        <div className='detail_title_box'>
          <p className='detail_brand_category'>{상품.브랜드}    /    {상품.category}</p>
          <p className={상품.category === '러닝화' ? 'detail_name' : 'detail_name detail_name_ko'}>{상품.name}</p>
          <div className='detail_price_row'>
            {상품.평점 && (
              <p className='detail_rate_review'>★ {상품.평점}    리뷰 {상품.리뷰수}개</p>
            )}
            <p className='detail_price'>{상품.price.toLocaleString()}원</p>
          </div>
          <div className='detail_line'></div>
          <p className='detail_desc'>{상품.description}</p>

          {상품.발너비 && (
            <div className='foot_width'>
              <p className='option_label'>발 너비</p>
              <div className='foot_width_select'>
                {상품.발너비.map((너비) => (
                  <button
                    key={너비}
                    type='button'
                    className='버튼 버튼--옵션 width_button'
                    aria-pressed={선택너비 === 너비}
                    onClick={() => set선택너비(너비)}
                  >
                    {너비이름[너비]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className='size_title'>
            <p className='option_label'>{상품.category === '러닝화' ? '사이즈 (mm)' : '사이즈'}</p>
            <p className='size_value'>
              {상품.사이즈.length === 0 ? 'FREE' : 선택사이즈 || '사이즈 선택'}
            </p>
          </div>

          {상품.사이즈.length > 0 && (
            <div className='size_list'>
              {상품.사이즈.map((사이즈) => (
                <button
                  key={사이즈}
                  type='button'
                  className='버튼 버튼--옵션 size_button'
                  aria-pressed={선택사이즈 === 사이즈}
                  onClick={() => set선택사이즈(사이즈)}
                >
                  {사이즈}
                </button>
              ))}
            </div>
          )}

          <div className='cart_bar'>
            <p className='size_notice' role='alert'>
              {담기시도 && 사이즈필요 && '사이즈를 선택해 주세요.'}
            </p>
            <button type='button' className='버튼 버튼--강조 cart_button' onClick={담기클릭}>
              장바구니에 담기
              <span className='cart_button_arrow'>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* 아래 띠 : 러닝화 RUN FIT · 의류·액세서리 GEAR FIT */}
      <div className='fit_band'>
        <h2 className={러닝화 ? 'fit_title' : 'fit_title fit_title_gear'}>
          {러닝화 ? 'RUN FIT' : 'GEAR FIT'}
        </h2>
        <div className='fit_list'>
          {띠목록.map(([이름, 값]) => (
            <div key={이름} className='fit_item'>
              <p className='fit_name'>{이름}</p>
              <p className='fit_value'>{값}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
