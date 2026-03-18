    <script>
      // 출력용
      window.addEventListener("mousemove", function (event) {
        document.querySelector(".clientX").innerText = event.clientX;
        document.querySelector(".clientY").innerText = event.clientY;
        document.querySelector(".offsetX").innerText = event.offsetX;
        document.querySelector(".offsetY").innerText = event.offsetY;
        document.querySelector(".pageX").innerText = event.pageX;
        document.querySelector(".pageY").innerText = event.pageY;
        document.querySelector(".screenX").innerText = event.screenX;
        document.querySelector(".screenY").innerText = event.screenY;
      });

      // 마우스 움직이기
      const cursor = document.querySelector(".mouse__cursor");

      window.addEventListener("mousemove", function (e) {
        // cursor.style.left = "200px";
        // cursor.style.top = "200px";
        cursor.style.left = e.clientX - 25 + "px";
        cursor.style.top = e.clientY - 25 + "px";

        // 마우스 효과
        // document.querySelector(".style1").addEventListener("mouseover", function () {
        //   cursor.classList.add("style1");
        // });
        // document.querySelector(".style1").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style1");
        // });
        // document.querySelector(".style2").addEventListener("mouseover", function () {
        //   cursor.classList.add("style2");
        // });
        // document.querySelector(".style2").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style2");
        // });

        // document.querySelector(".style3").addEventListener("mouseover", function () {
        //   cursor.classList.add("style3");
        // });
        // document.querySelector(".style3").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style3");
        // });
        // document.querySelector(".style4").addEventListener("mouseover", function () {
        //   cursor.classList.add("style4");
        // });
        // document.querySelector(".style4").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style4");
        // });
        // document.querySelector(".style5").addEventListener("mouseover", function () {
        //   cursor.classList.add("style5");
        // });
        // document.querySelector(".style5").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style5");
        // });
        // document.querySelector(".style6").addEventListener("mouseover", function () {
        //   cursor.classList.add("style6");
        // });
        // document.querySelector(".style6").addEventListener("mouseout", function () {
        //   cursor.classList.remove("style6");
        // });

        // for()문
        // for (let i = 1; i <= 6; i++) {
        //   document.querySelector(".style" + i).addEventListener("mouseover", function () {
        //     cursor.classList.add("style" + i);
        //   });
        //   document.querySelector(".style" + i).addEventListener("mouseout", function () {
        //     cursor.classList.remove("style" + i);
        //   });
        // }

        // forEach()문
        // document.querySelectorAll(".mouse__wrap span").forEach(function (element, index) {
        //   element.addEventListener("mouseover", function () {
        //     cursor.classList.add("style" + (index + 1));
        //   });
        //   element.addEventListener("mouseout", function () {
        //     cursor.classList.remove("style" + (index + 1));
        //   });
        // });

        // getAttribute()문
        // const style = document.querySelectorAll(".mouse__wrap span");
        // style.forEach((span) => {
        //   console.log(span);
        //   let attr = span.getAttribute("class");
        //   span.addEventListener("mouseover", () => {
        //     cursor.classList.add(span.getAttribute("class"));
        //   });
        //   span.addEventListener("mouseout", () => {
        //     cursor.classList.remove(span.getAttribute("class"));
        //   });
        // });

        // 변수제거
        document.querySelectorAll(".mouse__wrap span").forEach((span) => {
          span.addEventListener("mouseover", () => {
            cursor.classList.add(span.getAttribute("class"));
          });
          span.addEventListener("mouseout", () => {
            cursor.classList.remove(span.getAttribute("class"));
          });
        });
      });
    </script>

