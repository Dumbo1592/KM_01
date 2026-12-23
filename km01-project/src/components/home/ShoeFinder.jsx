import "./ShoeFinder.css";

// H03 러닝화 찾기 · 담당 SH · 부모가 넘기는 이름은 유지
// 신발 그림 · 질문 4개 · 선택 설명 · 초기화 · 결과 보기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ShoeFinder({ 선택조건, 조건변경 }) {
  return (
    <section className="Shoe_Finder">
      <header className="Shoe_Finder_Header">
        <div>
          <p>02 / THE FIT LAB</p>
          <h2>SHOE FINDER</h2>
          <p>
            아는 것만 골라 주세요. 모두 모르겠다면 리뷰 평점 순으로 추천해
            드려요.
          </p>
        </div>

        <div className="Shoe_Finder_Main">
          <div className="Shoe_Finder_Img">
            <p>FIT. 01</p>
            <img
              src="../../images/finder/standard.png"
              alt="슈파인더-기본"
              width={760}
              height={570}
            />
            <p>신발 위의 +를 눌러 원하는 느낌을 골라보세요</p>
          </div>
          <div className="Shoe_Finder_Select">
            <div className="Shoe_Finder_Question">
              <h3>어디에서 달릴까요?</h3>
              <div className="Shoe_Finder_Options">
                <button type="button">포장도로</button>
                <button type="button">흙길·자갈길</button>
                <button type="button">잘 모르겟어요</button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </section>
  );
}
