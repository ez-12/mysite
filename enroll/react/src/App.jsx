import Header from "./Header.jsx";
import CourseTable from "./CourseTable.jsx";
import CartPanel from "./CartPanel.jsx";
import { useEffect, useRef, useState } from "react";
import CourseName from "./CourseName.jsx";

// 최대 신청 가능 학점
export const MAX_CREDIT = 18;

function App()
{
    // 전체 개설 과목 목록을 저장
    const [courses, setCourses] = useState([]);
    // localStorage에 저장된 장바구니 정보를 불러옴
    const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("enrollCart") ?? "[]"));
    // 과목 추가 및 제거 결과 메시지와 메시지 종류를 저장
    const [showMessage, setShowMessage] = useState({text: "", kind: ""});
    // 과목 목록을 불러오는 중인지 확인
    const [loading, setLoading] = useState(true);
    // 과목 목록을 불러오지 못했을 때 오류 메시지 저장
    const [loadError, setLoadError] = useState("");
    // 검색 결과에 해당하는 과목 목록 저장
    const [shown, setShown] = useState([]);
    // 검색창에 입력한 검색어 저장
    const [query, setQuery] = useState("");
    // 신청 시작까지 남은 시간
    const [left, setLeft] = useState(3);
    // 신청 시작을 했는지
    const open = left === 0;
    // 카운트다운 출력
    const countdown = left === 0
    ? "신청이 시작되었습니다"
    : `신청 시작까지 ${left}초`;

    // JSON 파일에서 전체 개설 과목 목록을 불러오는 기능
    useEffect
    (
        () =>
        {
            async function load()
            {
                try
                {
                    // JSON 파일에 과목 목록 요청
                    const response = await fetch("data/courses.json");

                    // 요청이 정상적으로 처리되지 않았으면 오류 발생
                    if (!response.ok)
                    {
                        throw new Error(`상태 코드 ${response.status}`);
                    }

                    // JSON 데이터를 가져와 과목 목록에 저장
                    const data = await response.json();
                    setCourses(data);
                }
                catch (err)
                {
                    // 과목 목록을 불러오지 못한 경우 오류 메시지 저장
                    setLoadError(`불러오지 못했습니다 (${err.message})`);
                }
                finally
                {
                    // 로딩 상태 해제
                    setLoading(false);
                }
            }

            load()
        }, []
    );

    //신청 카운트 다운
    useEffect
    (
        () =>
        {
            if (left === 0) return;

            const id = setInterval
            (
                () =>
                {
                    setLeft((prev) => Math.max(0, prev - 1));
                }, 1000
            );

        return () => clearInterval(id);
    }, [left]
    );

    // 장바구니가 변경되면 localStorage에 저장
    useEffect
    (
        () =>
        {
            localStorage.setItem("enrollCart", JSON.stringify(cart));
        }, [cart]
    );

    // 검색어가 변경되면 과목 목록에서 일치하는 과목 검색
    useEffect
    (
        () =>
        {
            // 검색어 입력이 끝난 뒤 400ms 후 검색 실행
            const id = setTimeout
            (
                () =>
                {
                    // 과목 이름에 검색어가 포함된 과목만 검색 결과에 저장
                    setShown(courses.filter((c) => c.title.includes(query.trim())),);
                }, 400
            );

            // 새로운 검색어가 입력되면 이전 검색 타이머 취소
            return () => clearTimeout(id);
        }, [courses, query]
    );

    // 안내 메시지가 변경되면 2초 후 자동으로 삭제
    useEffect
    (
        () =>
        {
            if (!showMessage.text) return;

            const id = setTimeout
            (
                () =>
                {
                    setShowMessage({text: "", kind: ""});
                }, 2000
            );

            return () => clearTimeout(id);
        }, [showMessage]
    )

    // 선택한 과목들의 총 학점을 계산
    const sumCredits = (list) => list.reduce((acc, c) => acc + c.credit, 0);

    // 전체 과목 중 장바구니에 담긴 과목만 가져옴
    const pickedCourses = courses.filter((c) => cart.includes(c.code));

    // 수업 시간을 분 단위 숫자로 변환
    const toMinutes = (time) =>
    {
        const [h, m] = time.split(":").map(Number);
        return h * 60 + m;
    }

    // 두 과목의 요일이 같고 수업 시간이 겹치는지 확인
    const isOverlap = (a, b) =>
        a.day === b.day &&
        toMinutes(a.start) < toMinutes(b.end) &&
        toMinutes(b.start) < toMinutes(a.end);

    // 장바구니에 담긴 과목 중 수업 시간이 겹치는 과목 찾기
    const clashWith = (course) =>
        pickedCourses
            .filter((c) => c.code !== course.code)
            .find((c) => isOverlap(c, course));

    //안내 메시지
    function message(text, kind)
    {
        setShowMessage({text: text, kind: kind});
    }
    
    // 과목을 장바구니에 추가하는 기능
    function handleAdd(code)
    {
        // 과목 코드로 전체 과목 목록에서 해당 과목 찾기
        const cours = courses.find((c) => c.code === code);

        //신청 시간인지 확인
        if (!open)
        {
            message("아직 신청 시간이 아닙니다", "error");
            return;
        }

        // 해당 과목이 없거나 이미 장바구니에 담겨 있는지 확인
        if (!cours || cart.includes(code)) return;

        // 기존에 담긴 과목과 수업 시간이 겹치는지 확인
        const clash = clashWith(cours);
        if (clash)
        {
            // 수업 시간이 겹치면 오류 메시지 표시
            message(`시간이 겹칩니다: ${clash.title}`, "error");
            return;
        }

        // 과목 추가 후 최대 학점인 18학점을 초과하는지 확인
        if (sumCredits(pickedCourses) + cours.credit > MAX_CREDIT)
        {
            // 최대 학점을 초과하면 오류 메시지 표시
            message(`${MAX_CREDIT}학점을 넘을 수 없습니다`, "error");
            return;
        }

        // 모든 조건을 통과하면 장바구니에 과목 코드 추가
        setCart((prev) => [...prev, code]);

        // 과목 추가 성공 메시지 표시
        message(`담았습니다 : ${cours.title}`, "ok");
    }

    // 장바구니에서 과목을 제거하는 기능
    function handleRemove(code)
    {
        //신청 시간인지 확인
        if (!open)
        {
            message("아직 신청 시간이 아닙니다", "error");
            return;
        }

        // 과목 코드로 제거할 과목 정보 찾기
        const cours = courses.find((c) => c.code === code);

        // 장바구니에서 해당 과목을 제외한 새로운 배열 생성
        setCart((prev) => prev.filter((item) => item !== code));

        // 과목 제거 성공 메시지 표시
        message(`뺐습니다 : ${cours.title}`, "ok");
    }

    // 검색창에 입력한 값을 검색어 상태에 저장
    function handleList(e)
    {
        setQuery(e.target.value);
    }

    return (
        <>
            {/* 상단 제목 출력 */}
            <Header title="수강신청" />

            <main>
                <section className="panel courses">
                    <h2>개설 과목</h2>

                    {/* 사용 안 함: 수강신청 마감 카운트다운 기능 */}
                    <p id="countdown">{countdown}</p>

                    {/* 과목 이름을 검색하는 입력창 */}
                    <CourseName
                    query={query}
                    onList={handleList} />

                    {/* 전체 개설 과목 목록과 신청 버튼 출력 */}
                    <CourseTable
                    courses={courses}
                    shown={shown}
                    cart={cart}
                    clashWith={clashWith}
                    onAdd={handleAdd}
                    query={query}
                    loading={loading}
                    loadError={loadError} />
                </section>

                {/* 장바구니에 담긴 과목과 안내 메시지 출력 */}
                <CartPanel
                picked={pickedCourses}
                showMessage={showMessage}
                onRemove={handleRemove}
                loading={loading}  />
            </main>
        </>
    );
}

export default App;
