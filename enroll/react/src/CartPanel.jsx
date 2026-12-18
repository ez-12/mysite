import courses from "./data/courses.json";

function CartLIst({ cart, onRemove })
{
  const picked = courses.filter((c) => cart.includes(c.code));

  return (
    <>
      <ul id="cart-list">
        {picked.length === 0 ?
        (
          <li className="empty">담은 과목이 없습니다</li>
        ) :
        (
          picked.map
          (
            (u) =>
            (
                <li key={u.code}> {u.title} ({u.credit}학점){" "}
                    <button data-code={u.code} onClick={() => onRemove?.(u.code)}>
                        빼기
                    </button>
                </li>
            )
        )
        )}
      </ul>
      <p id="cart-total">{picked.length}과목</p>
    </>
  );
}

function CartPanel({ cart, onRemove })
{
  return (
    <section className="panel cart">
      <h2>담은 과목</h2>
      <CartLIst cart={cart} onRemove={onRemove} />
      <p id="message"></p>
      <label className="practice">
        <input type="checkbox" id="fail-mode" />
        저장 실패 연습
      </label>
    </section>
  );
}

export default CartPanel;