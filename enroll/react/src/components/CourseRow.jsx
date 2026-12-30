// 과목의 현재 신청 인원이 정원에 도달했는지 확인
const isFull = (c) => c.enrolled >= c.capacity;

function CourseRow({ course, cart, clashWith, onAdd, loading, loadError, shown, query })
{
    return (
        <tbody id="course-body">
            {
                loading ?
                (
                    // 과목 목록을 불러오는 중이면 로딩 안내 표시
                    <tr>
                        <td colSpan="5" className="empty">
                            과목을 불러오는 중…
                        </td>
                    </tr>
                ) :
                loadError ?
                (
                    // 과목 목록을 불러오지 못했으면 오류 메시지 표시
                    <tr>
                        <td colSpan="5" className="load-error">
                            {loadError}
                        </td>
                    </tr>
                ) :
                course.length === 0 ?
                (
                    // 개설 과목이 없으면 안내 문구 표시
                    <tr>
                        <td colSpan="5" className="empty">
                            개설 과목이 없습니다.
                        </td>
                    </tr>
                ) :
                shown.length === 0 && query !== "" ?
                (
                    // 검색 결과가 없으면 안내 문구 표시
                    <tr>
                        <td colSpan="5" className="empty">
                            찾는 과목이 없습니다.
                        </td>
                    </tr>
                ) :
                (
                    // 검색 결과에 해당하는 과목들을 표에 하나씩 출력
                    shown.map
                    (
                        (u) =>
                        {
                            // 현재 과목이 장바구니에 담겨 있는지 확인
                            const inCart = cart.includes(u.code);

                            // 장바구니에 담겼으면 담음, 정원이 찼으면 마감,
                            // 그 외에는 담기 버튼으로 표시
                            const label = inCart ? "담음" : isFull(u) ? "마감" : "담기";

                            // 장바구니에 없는 과목 중 시간이 겹치는 과목이 있는지 확인
                            const clash = !inCart && clashWith(u);

                            // 수업 시간이 겹치는 과목이면 겹침 표시
                            const tag = clash ? <span className="clash">겹침</span> : "";

                            return (
                                <tr key={u.code}>
                                    <td>{u.title}</td>
                                    <td className="num">{u.credit}</td>
                                    <td>{u.day} {u.start}-{u.end}{tag}</td>
                                    <td className="num">{u.enrolled} / {u.capacity}</td>
                                    <td>
                                        {/* 이미 담았거나 정원이 찬 과목은 버튼 비활성화 */}
                                        <button data-code={u.code} disabled={inCart || isFull(u)} onClick={() => onAdd(u.code)}>
                                            {label}
                                        </button>
                                    </td>
                                </tr>
                            );
                        }
                    )
                )
            }
        </tbody>
    );
}

export default CourseRow;
