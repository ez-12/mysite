import { state } from "./data.js";
import { value, loadItems, saveItems } from "./local.js";

const like = document.querySelector("#like");
const hate = document.querySelector("#hate");
const tmi = document.querySelector("#tmi");
const additional = document.querySelector("#additional");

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

const loaded = loadItems(state);
value(state).forEach((key) =>
{
    state[key] = loaded[key];
});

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

        let changed = false;

        value(state)
        .forEach
        (
            (key) =>
            {
                const input = inputs[key] ?? document.querySelector(`#${key}`);
                const val = input?.value.trim() ?? "";

                if (val)
                {
                    state[key] = [...state[key], { value: val }];
                    if (input) input.value = "";
                    changed = true;
                }
            }
        );

        if (changed)
        {
            saveItems(state);
            renderAll();
        }
    }
);