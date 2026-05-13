window.addEventListener("load", () => {
  // Isotope 레이아웃 정리 도구
  const grid = new Isotope("section", {
    // 정리할 대상 : ""
    itemSelector: "article",

    // article 너비를 기준으로 줄을 맞춤
    columWidth: "articl",

    // 움직일 때 0.3s 동안 부드럽게 이동
    transitionDuration: "0.3s",
  });

  // 메뉴 클릭시
  const btns = document.querySelectorAll("main ul li");
  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // a 태그 기본동작 기능을 막음
      e.preventDefault();

      // 클릭한 버튼 안에 있는 a태그의 href값을 가져오기
      const sort = e.target.getAttribute("href");
      grid.arrange({
        // sort 변수에 들어있는 조건으로 정렬
        filter: sort,
      });
      //    모든 버튼에서 "on"클래스를 제거(초기화)
      btns.forEach((btn) => {
        btn.classList.remove("on");
      });
      //   지금 클릭한 버튼에만 "on"클래스 추가
      e.currentTarget.classList.add("on");
    });
  });
});
