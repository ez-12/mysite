import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";

function App()
{
    return<>
    <Header title="수강신청" />
    <main>
        <section className="panel courses">
            <h2>개설 과목</h2>
            <p id="countdown"></p>
            <input id="search" placeholder="과목 이름으로 찾기" />
            <CourseTable />
        </section>
        <CartPanel />
  </main>
  </>
}

export default App;