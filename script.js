let img_ele = document.getElementById("image");
let heading = document.querySelector("h1");

let timer = setTimeout(function() {
    heading.textContent="The island is destroyed!";
    img_ele.src = "https://www.uk.emb-japan.go.jp/JAPANUKEvent/assets/images/2505/12-Daiwa-RadiationExposure-img.jpg";
}, 5000);


let num1 = Math.floor(Math.random() * 50);
let num2 = Math.floor(Math.random() * 50);


let h2_ele = document.createElement("h2");
h2_ele.textContent = `What is the output of ${num1} + ${num2}?`;
document.body.appendChild(h2_ele);


let input_ele = document.createElement("input");
input_ele.type = "number";
input_ele.placeholder = "Enter your answer";
input_ele.classList.add("animated-input");
document.body.appendChild(input_ele);


let submit_ele = document.createElement("button");
submit_ele.textContent = "Submit";
submit_ele.classList.add("animated-button");

submit_ele.onclick = function() {
    let userAnswer = Number(input_ele.value);
    let correctAnswer = num1 + num2;

    if (userAnswer === correctAnswer) {
        clearTimeout(timer);
        heading.textContent = "You saved the island!";
        img_ele.src = "https://thumbs.dreamstime.com/b/abandoned-ruins-serene-water-island-stunning-abandoned-ruins-perched-island-reflecting-calm-water-bright-sky-365653032.jpg?w=992";
        submit_ele.style.backgroundColor = "#4CAF50";
        submit_ele.textContent = "Correct!";
    } else{
        submit_ele.style.backgroundColor = "#e74c3c";
        submit_ele.textContent = "Wrong!";
    }
};
document.body.appendChild(submit_ele);











