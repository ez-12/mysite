import { MAX_CREDIT } from "../App.jsx";

function CartList({ picked, onRemove, loading })
{
    // 장바구니에 담긴 과목들의 총 학점 계산
    const total = picked.reduce((acc, c) => acc + Number(c.credit), 0)

    return (
        <>
            <ul id="cart-list">
                {
                    picked.length === 0 ?
                    (
                        // 장바구니가 비어 있으면 안내 문구 출력
                        <li className="empty">담은 과목이 없습니다</li>
                    ) :
                    loading ?
                    (
                        <li className="empty">담은 과목이 없습니다</li>
                    ) :
                    (
                        // 장바구니에 담긴 과목들을 하나씩 출력
                        picked.map
                        (
                            (u) =>
                            (
                                <li key={u.code}>
                                    {/* 과목 이름과 학점 표시 */}
                                    {u.title} ({u.credit}학점)

                                    {/* 버튼을 누르면 해당 과목을 장바구니에서 제거 */}
                                    <button data-code={u.code} onClick={() => onRemove?.(u.code)}>
                                        빼기
                                    </button>
                                </li>
                            )
                        )
                    )
                }
            </ul>

            {/* 장바구니에 담긴 과목 수와 총 학점 표시 */}
            {
                loading ?
                (
                    <p id="cart-total">0과목 0 / {MAX_CREDIT}학점</p>
                ) :
                <p id="cart-total">{picked.length}과목 {total} / {MAX_CREDIT}학점</p>
            }
        </>
    );
}

// 장바구니 전체 영역을 구성하는 컴포넌트
function CartPanel({ onRemove, showMessage, picked, loading })
{
    return (
        <section className="panel cart">
            <h2>담은 과목</h2>

            {/* 장바구니 과목 목록 출력 */}
            <CartList
            onRemove={onRemove}
            picked={picked}
            loading={loading} />

            {/* 메시지 종류에 따라 성공 또는 오류 스타일 적용 */}
            <p id="message" className={showMessage.kind}>{showMessage.text}</p>

            {/* 사용 안 함: 저장 실패 상황을 연습하기 위한 체크박스 */}
            <label className="practice">
                <input type="checkbox" id="fail-mode" />
                저장 실패 연습
            </label>
        </section>
    );
}

export default CartPanel;
