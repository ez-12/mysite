const introduction = document.querySelector("#lh");


const texts = (text) => `<li>${text}</li>`

function self()
{
    introduction.innerHTMLinnerHTML = state.lh
    .map
    (
        (c) =>
        {
            return`
            <li class="l">L<ul>${texts(c.likes)}</ul></li>
            <li class="h">H<ul>${texts(c.hates)}</ul></li>
            `
        }
    )
    .join("");
}

self();