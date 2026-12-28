import { useState } from "react";
import "./ShoeFinder.css";

const 질문목록 = [
  {
    항목: "노면",
    질문: "어디에서 달릴까요?",
    선택: ["포장도로·트랙", "흙길·자갈길", ""],
  },
  {
    항목: "쿠션",
    질문: "쿠션감은 어느정도가 좋나요?",
    선택: ["적당히", "푹신하게", ""],
  },
  {
    항목: "발너비",
    질문: "발 앞쪽은 어떻게 맞으면 좋나요?",
    선택: ["딱 맞게", "여유 있게", ""],
  },
  {
    항목: "뒤꿈치",
    질문: "발을 잡아주는 느낌은 어떤게 좋나요?",
    선택: ["자유롭게", "든든하게", ""],
  },
];

export default function ShoeFinder({ 선택조건, 조건변경 }) {
  const [선택부위, set선택부위] = useState("");
  let 신발이미지 = "/images/finder/standard.png";
  let 신발설명 = "기본 러닝화";

  if (선택부위 === "쿠션" && 선택조건.쿠션 === "푹신하게") {
    신발이미지 = "/images/finder/cushion.png";
    신발설명 = "푹신한 쿠션의 러닝화";
  } else if (선택부위 === "발너비") {
    if (선택조건.발너비 === "여유 있게") {
      신발이미지 = "/images/finder/wide.png";
      신발설명 = "발 앞쪽이 여유 있는 러닝화";
    } else {
      신발이미지 = "/images/finder/regular.png";
      신발설명 = "발 앞쪽이 딱 맞는 러닝화";
    }
  } else if (선택부위 === "뒤꿈치") {
    if (선택조건.뒤꿈치 === "자유롭게") {
      신발이미지 = "/images/finder/standard.png";
    } else if (선택조건.뒤꿈치 === "든든하게") {
      신발이미지 = "/images/finder/support.png";
      신발설명 = "뒤꿈치를 든든하게 잡아주는 러닝화";
    }
  } else if (선택부위 === "노면") {
    if (선택조건.노면 === "흙길·자갈길") {
      신발이미지 = "/images/finder/trail.png";
      신발설명 = "흙길·자갈길용 러닝화";
    } else {
      신발이미지 = "/images/finder/road.png";
      신발설명 = "러닝화 바닥";
    }
  }

  return (
    <section className="Shoe_Finder" id="shoe-finder">
      {/*⭐ PSY: 헤더 러닝화 찾기 이동 기능을 위해 id 추가함⭐ */}
      <div className="Shoe_Finder_Inner">
        <header className="Shoe_Finder_Header">
          <div>
            <p className="Shoe_Finder_Label">02 / THE FIT LAB</p>
            <h2>SHOE FINDER</h2>
            <p>
              아는 것만 골라 주세요. 모두 모르겠다면 리뷰 평점 순으로 추천해
              드려요.
            </p>
          </div>
          <div className="Shoe_Finder_Main">
            <div className="Shoe_Finder_Img">
              <p>FIT. 01 //</p>
              <img src={신발이미지} alt={신발설명} width={760} height={570} />

              {선택부위 !== "노면" && 선택부위 !== "발너비" && (
                <>
                  <button
                    type="button"
                    className={
                      선택부위 === "뒤꿈치"
                        ? "Shoe_Finder_Pin Shoe_Finder_Pin_Heel Shoe_Finder_Pin_Active"
                        : "Shoe_Finder_Pin Shoe_Finder_Pin_Heel"
                    }
                    aria-pressed={선택부위 === "뒤꿈치"}
                    onClick={() => set선택부위("뒤꿈치")}
                  >
                    <span className="Shoe_Finder_Pin_Plus">+</span>
                    <span>뒤꿈치</span>
                  </button>

                  <button
                    type="button"
                    className={
                      선택부위 === "쿠션"
                        ? "Shoe_Finder_Pin Shoe_Finder_Pin_Cushion Shoe_Finder_Pin_Active"
                        : "Shoe_Finder_Pin Shoe_Finder_Pin_Cushion"
                    }
                    aria-pressed={선택부위 === "쿠션"}
                    onClick={() => set선택부위("쿠션")}
                  >
                    <span className="Shoe_Finder_Pin_Plus">+</span>
                    <span>발밑</span>
                  </button>

                  <button
                    type="button"
                    className={
                      선택부위 === "발너비"
                        ? "Shoe_Finder_Pin Shoe_Finder_Pin_Front Shoe_Finder_Pin_Active"
                        : "Shoe_Finder_Pin Shoe_Finder_Pin_Front"
                    }
                    aria-pressed={선택부위 === "발너비"}
                    onClick={() => set선택부위("발너비")}
                  >
                    <span className="Shoe_Finder_Pin_Plus">+</span>
                    <span>발 앞쪽</span>
                  </button>

                  <button
                    type="button"
                    className={
                      선택부위 === "노면"
                        ? "Shoe_Finder_Pin Shoe_Finder_Pin_Sole Shoe_Finder_Pin_Active"
                        : "Shoe_Finder_Pin Shoe_Finder_Pin_Sole"
                    }
                    aria-pressed={선택부위 === "노면"}
                    onClick={() => set선택부위("노면")}
                  >
                    <span className="Shoe_Finder_Pin_Plus">+</span>
                    <span>신발 바닥</span>
                  </button>
                </>
              )}
              {(선택부위 === "노면" || 선택부위 === "발너비") && (
                <button
                  type="button"
                  className="버튼 Shoe_Finder_Full"
                  onClick={() => set선택부위("")}
                >
                  신발 전체 보기 ↗
                </button>
              )}
              <p>신발 위의 +를 눌러 원하는 느낌을 골라보세요</p>
            </div>

            <div className="Shoe_Finder_Select">
              {질문목록.map((문항) => (
                <div
                  key={문항.항목}
                  className={
                    선택부위 === 문항.항목
                      ? "Shoe_Finder_Question Shoe_Finder_Question_Active"
                      : "Shoe_Finder_Question"
                  }
                >
                  <h3>{문항.질문}</h3>
                  <div className="Shoe_Finder_Options">
                    {문항.선택.map((값) => (
                      <button
                        key={값}
                        type="button"
                        className="버튼"
                        aria-pressed={선택조건[문항.항목] === 값}
                        onClick={() => {
                          set선택부위(문항.항목);
                          조건변경(문항.항목, 값);
                        }}
                      >
                        {값 === "" ? "잘 모르겠어요" : 값}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="Shoe_Finder_Actions">
                <p className="Shoe_Finder_Note">
                  모두 잘 모르겠다면 리뷰 평점순으로 추천해 드려요.
                </p>
                <a
                  href="#shoe-results"
                  className="버튼 버튼--강조 Shoe_Finder_Submit"
                >
                  추천 러닝화 3켤레 보기
                </a>
              </div>
            </div>
          </div>
        </header>
      </div>
    </section>
  );
}
