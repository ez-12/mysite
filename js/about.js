const like = document.querySelector("#liked");
const hate = document.querySelector("#hated");

const texts = (text) => `<li>${text}</li>`

function self()
{
    like.innerHTML = state.lh
    .map((c) => texts(c.likes))
    .join("");

    hate.innerHTML = state.lh
    .map((c) => texts(c.hates))
    .join("");
}

self();