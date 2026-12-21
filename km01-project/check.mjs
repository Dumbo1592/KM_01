import { items } from './src/data/items.js'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import assert from 'node:assert/strict'

if (!items.length) {
  console.log('시작 상태 · 상품 0개, 데이터 검사 생략')
  if (process.argv.includes('--final')) throw Error('제출 전 상품 6개 이상 필요')
} else {
const 번호 = new Set(items.map(p => p.id))
assert((!process.argv.includes("--final") || items.length >= 6) && 번호.size === items.length, '최소 6개, 중복 번호 금지')
for (const p of items) {
  const 확인 = (ok, msg) => assert(ok, '상품 ' + p.id + ' · ' + msg)
  확인(Number.isInteger(p.id) && p.id >= 0, 'id 확인')
  for (const k of ['name','category','imageUrl','description']) 확인(typeof p[k] === 'string' && p[k].trim(), k)
  확인(['러닝화','의류','액세서리'].includes(p.category), '분류')
  확인(Number.isInteger(p.price) && p.price > 0, '원 단위 가격')
  확인(p.imageUrl.startsWith('/images/') && existsSync('public' + p.imageUrl), '이미지 파일')
  확인(Array.isArray(p.시간대) && p.시간대.length && p.시간대.every(t => ['주간','야간'].includes(t)), '시간대')
  확인(Array.isArray(p.사이즈) && p.사이즈.every(s => typeof s === 'string'), '사이즈')
  확인(Array.isArray(p.함께쓰기) && p.함께쓰기.every(i => 번호.has(i) && i !== p.id), '함께쓰기')
  for (const k of ['입문순서','추천순서']) {
    확인(p[k] && typeof p[k] === 'object' && !Array.isArray(p[k]), k)
    for (const [t, n] of Object.entries(p[k])) 확인(p.시간대.includes(t) && Number.isInteger(n) && n > 0, k)
  }
  if (p.category === '러닝화') {
    확인(['포장도로','흙길·자갈길'].includes(p.노면) && ['적당히','푹신하게'].includes(p.쿠션), '노면과 쿠션')
    확인(['자유롭게','든든하게'].includes(p.뒤꿈치) && p.발너비?.length && p.발너비.every(w => ['딱 맞게','여유 있게'].includes(w)), '뒤꿈치와 발너비')
    확인(Number.isFinite(p.평점) && p.평점 >= 0 && p.평점 <= 5, '평점')
    for (const k of ['리뷰요약','좋았던점','아쉬운점']) 확인(typeof p[k] === 'string' && p[k].trim(), k)
  } else {
    확인(Array.isArray(p.특징) && p.특징.length === 2, '특징 [형태, 특징]')
    확인(typeof p.사용팁 === 'string' && p.사용팁.trim(), '사용팁')
  }
}
for (const t of ['주간','야간']) for (const k of ['입문순서','추천순서']) {
  const 순서 = items.map(p => p[k][t]).filter(Boolean)
  assert(new Set(순서).size === 순서.length, t + k + ' 중복')
}
console.log('상품 ' + items.length + '개 · 사진 경로와 필드 확인')
}
for (const f of readdirSync('src',{ recursive:true }).filter(f => /\.jsx?$/.test(f))) {
  const 파일 = resolve('src',f)
  const 코드 = readFileSync(파일,'utf8')
  for (const [,경로] of 코드.matchAll(/(?:from|import)\s+['"](\.[^'"]+)['"]/g)) {
    assert(existsSync(resolve(dirname(파일),경로)), f + ' → ' + 경로)
  }
}
console.log('로컬 import 경로 정상')
