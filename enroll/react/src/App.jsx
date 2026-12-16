import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";

const state =
{
  cart: ["DB201", "GE101"],
};

function App()
{
    return<>
    <Header title="수강신청" />
    <main>
        <section className="panel courses">
            <h2>개설 과목</h2>
            <p id="countdown"></p>
            <input id="search" placeholder="과목 이름으로 찾기" />
            <CourseTable state={state}/>
        </section>
        <CartPanel state={state}/>
  </main>
  </>
}

export default App;