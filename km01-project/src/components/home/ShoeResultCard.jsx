import React from 'react'
import { Link } from 'react-router-dom'
import './ShoeResultCard.css'

export default function ShoeResultCard({ 신발, 순위 , 답한수 }) {
  return (
    <div className='shortlist_box'>
        <div className='recommend_bar'>
            <p className='recommend_reason'>
              {답한수 === 0 ? '리뷰 평점순' : `${신발.일치수} / ${답한수} 일치`}</p>
            <p className='recommend'>추천 0{순위}</p>
        </div>
        <img className='product_photo' src={신발.imageUrl} alt={신발.name} /> 
        <h3 className='product_name'>{신발.name}</h3>
        <p className='product_feature'>{신발.노면} · {신발.쿠션} · {신발.뒤꿈치}</p>
        <p className='product_review'>★{신발.평점} 리뷰 {신발.리뷰수}개</p>
        <Link className='product_link' to={`/items/${신발.id}`}>상품 상세 보기</Link>
    </div>
  )
}
