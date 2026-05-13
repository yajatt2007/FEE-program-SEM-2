function useSelector() {
    let box = document.getElementById("box")
    box.style.border = "2px solid red"

    let firstTitle = document.querySelector(".title")
    firstTitle.style.color = "blue"

    let allparagraphs = document.querySelectorAll(".text");
    allparagraphs.forEach(function (paragraph) {

        paragraph.style.color = "green"
    })};