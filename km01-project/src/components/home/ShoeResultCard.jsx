import React from 'react'
import './ShoeResultCard.css'

export default function ShoeResultCard({신발, 순위}) {
  return (
    <div className='shortlist_box'>
        <div className='recommend_bar'>
            <p className='recommend_reason'>4 / 4 일치</p>
            <p className='recommend'>추천 0{순위}</p>
        </div>
        <img className='product_photo' src={신발.imageUrl} alt={신발.name} /> 
        <h3 className='product_name'>{신발.name}</h3>
        <p>{신발.노면} · {신발.쿠션} · {신발.뒤꿈치}</p>
        <p>★{신발.평점} 리뷰 {신발.리뷰수}개</p>
        <p>상품 상세 보기</p>
    </div>
  )
}
