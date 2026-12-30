// 시간 글자를 분으로: "09:30" → 570 (9 × 60 + 30)
export const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// 두 과목의 시간이 겹치나: 같은 요일이고, 서로 상대가 끝나기 전에 시작한다
export const isOverlap = (a, b) =>
  a.day === b.day &&
  toMinutes(a.start) < toMinutes(b.end) &&
  toMinutes(b.start) < toMinutes(a.end);

// 시작이 이른 과목이 앞으로 (정렬에 넘기는 비교 함수)
export const byStart = (a, b) => toMinutes(a.start) - toMinutes(b.start);
