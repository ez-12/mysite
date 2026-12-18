const isFull = (c) => c.enrolled >= c.capacity;

function CourseRow({ course, cart, onAdd })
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

            return (
            <tr key={u.code}>
                <td>{u.title}</td>
                <td className="num">{u.credit}</td>
                <td>{u.day} {u.start}-{u.end}</td>
                <td className="num">{u.enrolled} / {u.capacity}</td>
                <td>
                    <button data-code={u.code} disabled={inCart || isFull(u)} onClick={() => onAdd(u.code)}>
                        {label}
                    </button>
                </td>
            </tr>
            );
        })
    }
    </tbody>
  );
}

export default CourseRow;