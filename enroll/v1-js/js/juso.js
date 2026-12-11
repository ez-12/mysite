const addrForm = document.querySelector("#addr-form");
const addrKeyword = document.querySelector("#addr-keyword");
const addrList = document.querySelector("#addr-list");
const addrPicked = document.querySelector("#addr-picked");
const applyForm = document.querySelector("#apply-form");
const applyName = document.querySelector("#apply-name");
const applyDetail = document.querySelector("#apply-detail");
const applyResult = document.querySelector("#apply-result");

// 도로명 주소 검색
const JUSO_URL = "https://business.juso.go.kr/addrlink/addrLinkApi.do";

// 주소 줄
const addrItem = (a) => `<li data-addr="${a.roadAddr}">${a.zipNo} ${a.roadAddr}</li>`;

let findId;

async function searchAddress(keyword)
{
    const params = new URLSearchParams
    (
        {
            confmKey: JUSO_KEY,
            currentPage: 1,
            countPerPage: 5,
            keyword: keyword,
            resultType: "json",
        }
    );
    const response = await fetch(`${JUSO_URL}?${params}`);
    if (!response.ok)
    {
        throw new Error(`상태 코드 ${response.status}`);
    }
    const data = await response.json();
    const { common, juso } = data.results;
    if (common.errorCode !== "0")
    {
        throw new Error(common.errorMessage);
    }
    return juso;
};

// 주소 찾기
async function findAddress()
{
    addrList.innerHTML = '<li class="empty">찾는 중…</li>';
    try
    {
        const list = await searchAddress(addrKeyword.value.trim());
        addrList.innerHTML = list.length
            ? list.map(addrItem).join("")
            : '<li class="empty">찾는 주소가 없습니다</li>';
    }
    catch (err)
    {
        addrList.innerHTML = `<li class="error">${err.message}</li>`;
    }
};
 
// Enter · 주소 찾기 버튼
addrForm.addEventListener
(
    "submit", (e) =>
    {
        e.preventDefault();
        findAddress();
    }
);

// 목록에서 고르기
addrList.addEventListener
(
    "click", (e) =>
    {
        const addr = e.target.dataset.addr;
        if (!addr) return;
        state.address = addr;
        addrPicked.textContent = addr;
        addrList.innerHTML = "";
    }
);

// 칠 때마다 찾기
addrKeyword.addEventListener
(
    "input", () =>
    {
        clearTimeout(findId);
        if (addrKeyword.value.trim().length < 2) return;
        findId = setTimeout(findAddress, 400);
    }
);

// 신청서 결과
function showApply(text, kind)
{
  applyResult.textContent = text;
  applyResult.classList.remove("ok", "error");
  applyResult.classList.add(kind);
}

// 신청서 보내기
applyForm.addEventListener
(
    "submit", async (e) =>
    {
        e.preventDefault();
        if (state.cart.length === 0 || !state.address)
        {
            showApply("과목을 담고 주소를 골라 주세요", "error");
            return;
        }
        const form =
        {
            name: applyName.value.trim(),
            address: `${state.address} ${applyDetail.value.trim()}`.trim(),
            courses: state.cart,
        };
        showApply("보내는 중…", "ok");
        try
        {
            const response = await fetch
            (
                "https://httpbin.org/post",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                }
            );
            if (!response.ok)
            {
                throw new Error(`상태 코드 ${response.status}`);
            }
            const data = await response.json();
            const sent = data.json;
            showApply(`접수되었습니다: ${sent.name}님`, "ok");
        }
        catch (err)
        {
            showApply(`보내지 못했습니다 (${err.message})`, "error");
        }
    }
);
