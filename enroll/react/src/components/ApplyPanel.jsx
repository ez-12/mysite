
function ApplyPanel({cart})
{
    
    return (
        <>
            <section class="panel week">
                <h2>내 시간표</h2>
                <div id="timetable"></div>
            </section>
            <section class="panel apply">
                <h2>신청서</h2>
                <form id="addr-form">
                    <input id="addr-keyword" placeholder="도로명 · 건물 이름" />
                    <button>주소 찾기</button>
                </form>
                <ul id="addr-list"></ul>
                <form id="apply-form">
                    <p>교재 받을 주소: <b id="addr-picked">위에서 찾아 고른다</b></p>
                    <input id="apply-detail" placeholder="상세 주소 (동 · 호수)" />
                    <input id="apply-name" placeholder="이름" required />
                    <button>신청서 보내기</button>
                </form>
                    <label class="practice">
                        서버 응답 연습
                        <select id="post-mode">
                            <option value="post">정상 (200)</option>
                            <option value="status/400">400</option>
                            <option value="status/409">409</option>
                            <option value="status/500">500</option>
                        </select>
                    </label>
                    <p id="apply-result"></p>
            </section>
            </>
    );
}

export default ApplyPanel;