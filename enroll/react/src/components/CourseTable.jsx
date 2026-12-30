import CourseRow from "./CourseRow.jsx";

function CourseTable({ courses, cart, clashWith, onAdd, loading, loadError, shown, query })
{
    return (
        <table>
            <thead>
                <tr>
                    <th>과목</th>
                    <th>학점</th>
                    <th>시간</th>
                    <th>신청 / 정원</th>
                    <th></th>
                </tr>
            </thead>
            <CourseRow
            course={courses}
            shown={shown}
            cart={cart}
            clashWith={clashWith}
            onAdd={onAdd}
            loading={loading}
            loadError={loadError}
            query={query} />
        </table>
    );
}

export default CourseTable;
