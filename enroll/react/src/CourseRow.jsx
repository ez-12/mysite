const isFull = (c) => c.enrolled >= c.capacity;

function CourseRow({ course, cart, clashWith, onAdd, loading })
{
    if (loading)
    {
        return (
            <tbody id="course-body">
                <tr>
                    <td colspan="5" className="empty">과목을 불러오는 중…</td>
                </tr>
            </tbody>
        )
    }
    else
    {
        return (
            <tbody id="course-body">
                {
                    course
                        .map(
                            (u) =>
                            {
                                const inCart = cart.includes(u.code);
                                const label = inCart ? "담음" : isFull(u) ? "마감" : "담기";
                                const clash = !inCart && clashWith(u);
                                const tag = clash ? <span className="clash">겹침</span> : "";

                                return (
                                    <tr key={u.code}>
                                        <td>{u.title}</td>
                                        <td className="num">{u.credit}</td>
                                        <td>{u.day} {u.start}-{u.end}{tag}</td>
                                        <td className="num">{u.enrolled} / {u.capacity}</td>
                                        <td>
                                            <button data-code={u.code} disabled={inCart || isFull(u)} onClick={() => onAdd(u.code)}>
                                                {label}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            }
                        )
                }
            </tbody>
        );
    }
}

export default CourseRow;