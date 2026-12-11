const visitText = localStorage.getItem("visits");

const count = Number(visitText) + 1;

localStorage.setItem("visits", count);

const visitCount = document.querySelector("#visit");

visitCount.textContent = `방문 ${count}번째`;

//

const lists = localStorage.getItem("list");

export const listSave = (list) =>
{
    try
    {
        if (!lists) return null;

        const parsed = JSON.parse(lists);
        const result = {};

        list
        .forEach
        (
            (list) =>
            {
                if (Array.isArray(parsed[list]))
                {result[list] = parsed[list]}
            }
        );
        return result;
    }
    catch (err)
    {
        console.error("localStorage 항목 불러오기 실패:", err);
        return null;
    }
};

