import courses from "./data/courses.json";
import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";
import { useState } from "react";

export const MAX_CREDIT = 18;

function App()
{
  const sumCredits = (list) => list.reduce((acc, c) => acc + c.credit, 0);

  const [cart, setCart] = useState([]);
  const [showMessage, setShowMessage] = useState({text: "", kind: ""});
 
  const pickedCourses = courses.filter((c) => cart.includes(c.code));

  const toMinutes = (time) =>
  {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  }

  const isOverlap = (a, b) =>
    a.day === b.day &&
    toMinutes(a.start) < toMinutes(b.end) &&
    toMinutes(b.start) < toMinutes(a.end);
  
  const clashWith = (course) =>
    pickedCourses
      .filter((c) => c.code !== course.code)
      .find((c) => isOverlap(c, course));

  function handleAdd(code)
  {
    const cours = courses.find((c) => c.code === code);
    const clash = clashWith(cours);
    if (clash)
    {
        setShowMessage({text: `시간이 겹칩니다: ${clash.title}`, kind : "error"});
        return;
    }
    if (sumCredits(pickedCourses) + cours.credit > MAX_CREDIT)
      {
        setShowMessage({text: `${MAX_CREDIT}학점을 넘을 수 없습니다`, kind: "error"});
        return;
      }
    setCart((prev) => [...prev, code]);
    setShowMessage({text: `담았습니다: ${cours.title}`, kind: "ok"})
  }

  function handleRemove(code)
  {
    setCart((prev) => prev.filter((item) => item !== code));
    setShowMessage({text: "뺐습니다", kind: "ok"});
  }

  return (
    <>
      <Header title="수강신청" />
      <main>
        <section className="panel courses">
          <h2>개설 과목</h2>
          <p id="countdown"></p>
          <input id="search" placeholder="과목 이름으로 찾기" />
          <CourseTable courses={courses} cart={cart} clashWith={clashWith} onAdd={handleAdd} />
        </section>
        <CartPanel courses={courses} cart={cart} picked={pickedCourses} showMessage={showMessage} MAX_CREDIT={MAX_CREDIT} onRemove={handleRemove} />
      </main>
    </>
  );
}

export default App;