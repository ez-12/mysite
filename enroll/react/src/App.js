import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";
import { useEffect, useState } from "react";
import CourseName from "./CourseName.jsx";

export const MAX_CREDIT = 18;

function App()
{
    const [courses, setCourses] = useState([]);
    const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("enrollCart") ?? "[]"));
    const [showMessage, setShowMessage] = useState({text: "", kind: ""});
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [search, setSearch] = useState([]);
    const [query, setQuery] = useState("");

    useEffect
    (
        () =>
        {
            async function load()
            {
                try
                {
                    const response = await fetch("data/courses.json");

                    if (!response.ok)
                    {
                        throw new Error(`상태 코드 ${response.status}`);
                    }

                    const data = await response.json();

                    setCourses(data);
                }
                catch (err)
                {
                    setLoadError(`불러오지 못했습니다 (${err.message})`);
                }
                finally
                {
                    setLoading(false);
                }
            }

            load()
        }, []
    );

    useEffect
    (
        () =>
        {
            const id = setTimeout
            (
                () =>
                {
                    setSearch(courses.filter((c) => c.includes(query.trim())),);
                }, 400
            );

            return () => clearTimeout(id);
        }, [query]
    );

    const sumCredits = (list) => list.reduce((acc, c) => acc + c.credit, 0);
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

        if (!cours || cart.includes(code)) return;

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
        setShowMessage({text: `담았습니다 : ${cours.title}`, kind: "ok"})
    }

    function handleRemove(code)
    {
        const cours = courses.find((c) => c.code === code);

        setCart((prev) => prev.filter((item) => item !== code));
        setShowMessage({text: `뺐습니다 : ${cours.title}`, kind: "ok"});
    }

    function handleList()
    {
        
    }

    return (
        <>
            <Header title="수강신청" />

            <main>
                <section className="panel courses">
                    <h2>개설 과목</h2>
                    <p id="countdown"></p>
                    <CourseName />
                    <CourseTable
                        courses={courses}
                        cart={cart}
                        clashWith={clashWith}
                        onAdd={handleAdd}
                        loading={loading}
                        loadError={loadError}
                    />
                </section>

                <CartPanel
                    picked={pickedCourses}
                    showMessage={showMessage}
                    onRemove={handleRemove}
                />
            </main>
        </>
    );
}

export default App;