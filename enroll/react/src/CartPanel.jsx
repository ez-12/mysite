import { MAX_CREDIT } from "./App";

function CartList({ picked, onRemove })
{
    const total = picked.reduce((acc, c) => acc + Number(c.credit), 0)

    return (
        <>
            <ul id="cart-list">
                {picked.length === 0 ?
                    (
                        <li className="empty">담은 과목이 없습니다</li>
                    ) :
                    (
                        picked
                            .map
                            (
                                (u) =>
                                (
                                    <li key={u.code}> {u.title} ({u.credit}학점)
                                        <button data-code={u.code} onClick={() => onRemove?.(u.code)}>
                                            빼기
                                        </button>
                                    </li>
                                )
                            )
                    )}
            </ul>

            <p id="cart-total">{picked.length}과목 {total} / {MAX_CREDIT}학점</p>
        </>
    );
}

function CartPanel({ onRemove, showMessage, picked })
{
    return (
        <section className="panel cart">
            <h2>담은 과목</h2>

            <CartList onRemove={onRemove} picked={picked} />

            <p id="message" className={showMessage.kind}>{showMessage.text}</p>

            <label className="practice">
                <input type="checkbox" id="fail-mode" />
                저장 실패 연습
            </label>
        </section>
    );
}

export default CartPanel;