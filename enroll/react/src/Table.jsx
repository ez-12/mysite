import courses from "./data/courses.json";

export const state =
{
  cart: ["DB201", "GE101"],
};

const isFull = (c) => c.enrolled >= c.capacity;

function Table()
{
    return(
        <>
            {
                courses
                .map
                (
                    (u) =>
                    {
                        const inCart = state.cart.includes(u.code)
                        const label = inCart ? "담음" : isFull(u) ? "마감" : "담기"

                        return <tr key={u.code}>
                            <td>{u.title}</td>
                            <td className="num">{u.credit}</td>
                            <td>{u.day} {u.start}-{u.end}</td>
                            <td className="num">{u.capacity} / {u.enrolled}</td>
                            <td><button data-code={u.code} disabled={inCart || isFull(u)}>{label}</button></td>
                        </tr>
                    }
                )
            }
        </>
    );
}

export default Table;