const visitSum = "visits";
const lists = "items";

export const value = (obj) =>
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

export const renderVisit = (selector = "#visit") =>
{
    const visitCount = document.querySelector(selector);
    if (!visitCount) return;

    const visitText = localStorage.getItem(visitSum);
    const count = Number(visitText) + 1;

    localStorage.setItem(visitSum, count);
    visitCount.textContent = `방문 ${count}번째`;
};

renderVisit("#visit");

export const loadItems = (baseState) =>
{
    const keys = value(baseState);
    const result = {};

    keys.forEach((key) =>
    {
        result[key] = [...baseState[key]];
    });

    try
    {
        const raw = localStorage.getItem(lists);
        if (!raw) return result;

        const saved = JSON.parse(raw);
        keys.forEach((key) =>
        {
            if (Array.isArray(saved?.[key]))
            {
                result[key] = saved[key];
            }
        });
    }
    catch (err)
    {
        console.error(err);
    }

    return result;
};

export const saveItems = (source) =>
{
    const keys = value(source);
    const payload = {};

    keys.forEach((key) =>
    {
        payload[key] = source[key];
    });

    localStorage.setItem(lists, JSON.stringify(payload));
};