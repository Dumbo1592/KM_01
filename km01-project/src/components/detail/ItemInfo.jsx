// D01 상품 정보 · 담당 JS · 부모가 넘기는 이름은 유지
// 경로(러닝 용품 / 분류 / 상품명) · 대표 사진과 BEST 배지 · 브랜드 / 분류 · 상품명 · 평점 · 가격 · 추천 문장
// 아래 띠 · 러닝화는 RUN FIT(달리는 길 · 발밑 느낌 · 뒤꿈치 · 발 앞쪽), 의류·액세서리는 GEAR FIT(형태 · 특징 · 사이즈)
// 아래 작업칸 표시를 담당 화면으로 교체

import './ItemInfo.css'
import { items } from '../../data/items'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ItemInfo({ 상품정보 }) {
  const 상품 = items.find((item) => item.id === 0)
  const [선택사이즈,set선택사이즈] = useState('')
  const [선택너비,set선택너비] = useState('딱 맞게')
  const 너비이름 = {'딱 맞게' : '일반', '여유 있게': '넓게'}
  const [담기시도, set담기시도] = useState(false)
  const 사이즈필요 = 상품.사이즈.length >0 && 선택사이즈 === ''
  
  const 장바구니담기 = () => {
    if (사이즈필요){
      set담기시도(true)
      return
    }

  }


  return (
    <section>
      <div className='detail_history'>
        <Link to=''>← 러닝 용품</Link><span>/</span>
        <Link to=''>{상품.category}</Link><span>/</span>
        <span>{상품.name}</span>
      </div>
      <div className='detail_box'>
        <div className='detail_photo_box'>
          <img className="detail_photo" src={상품.imageUrl} alt={상품.name} />
          {상품.배지 && <p className='best_tag'>{상품.배지}</p>}
          <p className='product_view'>01   /   PRODUCT VIEW</p>
        </div>
        <div className='detail_title_box'>
          <p className='detail_brand_category'>{상품.브랜드}    /    {상품.category}</p>
          <p className='detail_name'>{상품.name}</p>
          {상품.평점 && (
  <p className='detail_rate_review'>★ {상품.평점}    리뷰 {상품.리뷰수}개   ↓</p>
)}
<p className='detail_price'>{상품.price.toLocaleString()}원</p>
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
  <p className='option_label'>사이즈 (mm)</p>
  <p className='size_value'>{선택사이즈 === '' ? '사이즈 선택' : 선택사이즈}</p>
</div>
          <div className='size_list'>
            {상품.사이즈.length === 0 ? (
              <p>FREE</p>
            ):(
              상품.사이즈.map((사이즈)=>(
              <button
                key = {사이즈}
                type='button'
                className={선택사이즈 === 사이즈 ? '버튼 버튼--옵션 size_button' : '버튼 버튼--옵션 size_button'}
                aria-pressed={선택사이즈 === 사이즈}
                onClick={()=>set선택사이즈(사이즈)}>{사이즈}</button>
            ))
          )}
          </div>
          <div >
            <p className='size_notice' role='alert'>{담기시도 && 사이즈필요 && '사이즈를 선택해주세요'}</p>
          
            <button type='button' className='버튼 버튼--강조 cart_button'>
              장바구니에 담기
              <span className='cart_button_arrow'>→</span>
            </button>
          </div>
        </div>   {/* detail_title_box 닫기 */}
      </div>   {/* detail_box 닫기 */}
    </section>
  )
}




