import courses from "./data/courses.json";
import { state } from "./Table.jsx";

function CartList()
{
    const picked = courses.filter((u) => state.cart.includes(u.code));

    return(
        <>
            {
                picked.length === 0 ?
                <li className="empty">담은 과목이 없습니다</li> :
                picked
                .map
                (
                    (u) => 
                    <li key={u.code}>{u.title} ({u.credit}학점) <button data-code={u.code}>빼기</button></li>
                )
            }
        </>
    );
}

export default CartList;

