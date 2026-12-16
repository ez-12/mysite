import courses from "./data/courses.json";
import CourseRow from "./CourseRow.jsx";

export const state =
{
  cart: ["DB201", "GE101"],
};

function CourseTable()
{
    return(
        <table>
            <thead>
                <tr><th>과목</th><th>학점</th><th>시간</th><th>신청 / 정원</th><th></th></tr>
            </thead>
            <CourseRow course={courses} state={state}/>
        </table>
    );
}

export default CourseTable;