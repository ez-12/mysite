const MAX_CREDIT = 18;
const SAVE_KEY = "enrollCart";

let courses = [];

const state =
{
    cart: JSON.parse(localStorage.getItem(SAVE_KEY) ?? "[]"),
    opend: false,
    saving: false,
    loading: true,
    loadError: "",
    address: "",
};

const courseBody = document.querySelector("#course-body");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const message = document.querySelector("#message");
const failMode = document.querySelector("#fail-mode");
const countdown = document.querySelector("#countdown");

const pickedCourses = () => courses.filter((c) => state.cart.includes(c.code));
const sumCredits = (list) => list.reduce((acc, c) => acc + c.credit, 0);
const isFull = (c) => c.enrolled >= c.capacity;
const noticeRow = (text, kind) => `<tr><td colspan="5" class="${kind}">${text}</td></tr>`;

const save = () => localStorage.setItem(SAVE_KEY, JSON.stringify(state.cart));

let messageId;
let left = 3;

// 저장
function saveToServer(cart)
{
  const p = new Promise
  (
    (resolve, reject) =>
    {
      setTimeout
      (
        () =>
        {
          if (failMode.checked)
          {
            reject(new Error("서버에 저장하지 못했습니다."));
            
            return;
          }
          resolve(cart);
        }
        ,1000
      );
    }
  );
  return p;
};

// 개설 과목 표
function renderCourses()
{
    if (state.loading)
    {
        courseBody.innerHTML = noticeRow("과목을 불러오는 중…", "empty");
        return;
    }
    if (state.loadError)
    {
        courseBody.innerHTML = noticeRow(state.loadError, "load-error");
        return;
    }
    if (courses.length === 0)
    {
        courseBody.innerHTML = noticeRow("개설 과목이 없습니다", "empty");
    }
    courseBody.innerHTML = courses
    .map
    (
        (c) =>
        {
            const inCart = state.cart.includes(c.code);
            const label = inCart ? "담음" : isFull(c) ? "마감" : "담기";
            
            return `<tr class="${isFull(c) ? "full" : ""}">
                    <td>${c.title}</td>
                    <td class="num">${c.credit}</td>
                    <td>${c.day} ${c.start}-${c.end}</td>
                    <td class="num">${c.enrolled} / ${c.capacity}</td>
                    <td><button data-code="${c.code}" ${inCart || isFull(c) ? "disabled" : ""}>${label}</button></td>
                    </tr>`;
        }
    )
    .join("");
};

// 개설 과목 불러오기
async function loadCourses()
{
    try
    {
        const response = await fetch("data/courses.json");
        if (!response.ok)
        {
            throw new Error(`상태 코드 ${response.status}`);
        }
        courses = await response.json();
    }
    catch (err)
    {
        state.loadError = `과목을 불러오지 못했습니다 (${err.message})`;
    }
    finally
    {
        state.loading = false;
        render();
    }
};

// 담은 과목 학점 합계
function renderCart()
{
    const picked = pickedCourses();
    cartList.innerHTML = picked.length
        ? picked.map((c) => `<li>${c.title} (${c.credit}학점) <button data-code="${c.code}">빼기</button></li>`).join("")
        : '<li class="empty">담은 과목이 없습니다.</li>';
    cartTotal.textContent = `${picked.length}과목 · ${sumCredits(picked)} / ${MAX_CREDIT}학점`;
};

function render()
{
    renderCourses();
    renderCart();
};

// 안내 메시지
function showMessage(text, kind)
{
    message.textContent = text;
    message.classList.remove("ok", "error");
    message.classList.add(kind);
    clearTimeout(messageId);
    messageId = setTimeout
    (
        () =>
        {
            message.textContent = "";
        }
        ,2000
    );
};

// 담기
courseBody.addEventListener
(
    "click", async (e) =>
    {
        const code = e.target.dataset.code
        const course = courses.find((c) => c.code === code);
        if (!code) return;
        if (!state.opend)
        {
            showMessage("아직 신청 시간이 아닙니다.", "error");
            state.opend = true
            return;
        }
        if (state.saving) return;
        if (state.cart.includes(code)) return;
        if (sumCredits(pickedCourses()) + courses.credit > MAX_CREDIT)
        {
            showMessage(`${MAX_CREDIT}학점을 넘을 수 없습니다.`, "error");
            return;
        }
        state.saving = true;
        showMessage("저장중...", "ok");
        try
        {
            const cart = await saveToServer([...state.cart, code]);
            state.cart = cart;
            save();
            render();
            showMessage(`${course.title}를 담았습니다.`, "ok");
        }
        catch (err)
        {
            showMessage(err.message, "error");
        }
        finally
        {
            state.saving = false;
        }
    }
);

// 빼기
cartList.addEventListener
(
    "click", async (e) =>
    {
        const code = e.target.dataset.code;
        const course = courses.find((c) => c.code === code);
        if (!code) return;
        state.saving = true;
        showMessage("저장중...", "ok");
        try
        {
            const list = state.cart.filter((x) => x !== code);
            const cart = await saveToServer(list);
            state.cart = cart;
            save();
            render();
            showMessage(`${course.title}뺐습니다`, "ok");
        }
        catch (err)
        {
            showMessage(err.message, "error");
        }
        finally
        {
            state.saving = false;
        }
    }
);

render();
loadCourses();

countdown.textContent = `신청 시작까지 ${left}초`;

const countdownId = setInterval
(
  () =>
    {
      left = left - 1;
      if (left > 0)
        {
          countdown.textContent = `신청 시작까지 ${left}초`;
          return;
        }
      clearInterval(countdownId);
      countdown.textContent = "신청이 시작되었습니다";
    }
    ,1000
);