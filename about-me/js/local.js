const visitCount = document.querySelector("#visit");

const visitText = localStorage.getItem("visits");

const count = Number(visitText) + 1;

localStorage.setItem("visits", count);

visitCount.textContent = `방문 ${count}번째`;
//