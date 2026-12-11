import { state } from "./data.js";

const like = document.querySelector("#like");
const hate = document.querySelector("#hate");
const tmi = document.querySelector("#tmi");
const additional = document.querySelector("#additional");

const value = (obj) =>
    Object
    .keys(obj)
    .filter
    (
        (key) =>
        {
            const arr = obj[key];
            return Array.isArray(arr) && arr.length > 0 && "value" in arr[0];
        }
    );

const self = (tag, texts) =>
{
    const target = typeof tag === "string"
            ? document.querySelector(tag)
            : tag;
    if (!target) return;

    target.innerHTML = (texts ?? [])
    .map((text) => `<li>${text.value}</li>`)
    .join("");
};

const renderAll = () =>
{
    value(state)
    .forEach
    (
        (key) =>
        {
            const list =
            document.querySelector(`#${key}`);
            if (list)
            {
                self(list, state[key]);
            }
        }
    );
};

renderAll();

additional?.addEventListener
(
    "submit", (e) => 
    {
        e.preventDefault();

        const inputs =
        {
            likes: like,
            hates: hate,
            tmis: tmi
        };

        value(state)
        .forEach
        (
            (key) =>
            {
                const input = inputs[key] ?? document.querySelector(`${key}`);
                const val = input?.value.trim() ?? "";

                if (val)
                {
                    state[key] = [...state[key], {value: val}];
                    if (input) input.value = "";
                }
            }
        );
        renderAll();
    }
);
