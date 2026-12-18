import courses from "./data/courses.json";
import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";
import { useState } from "react";

function App()
{
  const [cart, setCart] = useState([]);

  function handleAdd(code)
  {
    setCart((prev) => [...prev, code]);
  }
  function handleRemove(code)
  {
    setCart((prev) => prev.filter((item) => item !== code));
  }

  return (
    <>
      <Header title="수강신청" />
      <main>
        <section className="panel courses">
          <h2>개설 과목</h2>
          <p id="countdown"></p>
          <input id="search" placeholder="과목 이름으로 찾기" />
          <CourseTable courses={courses} cart={cart} onAdd={handleAdd} />
        </section>
        <CartPanel courses={courses} cart={cart} onRemove={handleRemove} />
      </main>
    </>
  );
}

export default App;