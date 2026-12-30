function CourseName({query, onList})
{
    return (
            <input id="search" value={query} onChange={onList} placeholder="과목 이름으로 찾기" />
    )
}

export default CourseName;