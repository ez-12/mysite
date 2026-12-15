import Table from "./Table.jsx";
import CartList from "./CartList.jsx";

function App()
{
    return<div>
    <header>
        <h1>수강신청</h1>
        <a href="../index.html">홍길동의 사이트로</a>
    </header>
    <main>
        <section className="panel courses">
            <h2>개설 과목</h2>
            <p id="countdown"></p>
            <input id="search" placeholder="과목 이름으로 찾기" />
            <table>
                <thead>
                    <tr><th>과목</th><th>학점</th><th>시간</th><th>신청 / 정원</th><th></th></tr>
                </thead>
                <tbody id="course-body"><Table /></tbody>
            </table>
        </section>
        <section className="panel cart">
            <h2>담은 과목</h2>
            <ul id="cart-list"><CartList /></ul>
            <p id="cart-total"></p>
            <p id="message"></p>
            <label className="practice">
            <input type="checkbox" id="fail-mode" />
            저장 실패 연습
            </label>
        </section>
  </main>
  </div>
}

export default App;