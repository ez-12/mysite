import courses from "./data/courses.json";
import { state } from "./Table.jsx";

function CartList()
{
    return(
        <>
            {
                state.cart.length === 0 ?
                <li className="empty">담은 과목이 없습니다</li> :
                courses
                .filter
                (
                    (u) =>
                    state.cart.includes(u.code)
                )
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

