const headers = ["과목코드", "과목명", "학점", "요일", "시간", "정원", "신청"];

const couesers =
[
  {codes: "CS101", names: "웹 프로그래밍 기초", credits: 3, days: "월", times: "09:00 ~ 12:00", capacities: 30},
  {codes: "CS102", names: "자바 입문", credits: 3, days: "화", times: "09:00 ~ 12:00", capacities: 30},
  {codes: "DB201", names: "데이터 베이스", credits: 2, days: "수", times: "13:00 ~ 15:00", capacities: 25},
  {codes: "CS103", names: "알고리즘 기초", credits:2, days: "목", times: "13:00 ~ 15:00", capacities: 25},
];

const sumCredits = (list) => list.reduce((sum, c) => sum + c.credits, 0);

const cell = (text) => `<td>${text}</td>`;

const renderHead = () => `<thead><tr><th class="top" colspan="7">수강 과목 데이터</th></tr><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;

const renderRow = ({ codes, names, credits, days, times, capacities }, i) =>
{
  let rowHtml = `<tr>${cell(codes)}${cell(names)}<td class="tds">${credits}</td>${cell(days)}`;
  if (i % 2 === 0)
  {
    rowHtml = rowHtml + `<td rowspan="2" class="tds">${times}</td>`;
  }
  rowHtml = rowHtml + `<td class="tds">${capacities}</td>`
  rowHtml = rowHtml + `<td class="tds"><form action="https://httpbin.org/post" method="post" class"forms">`;
  rowHtml = rowHtml + `<input type="hidden" name="course" value="${codes}">`;
  return rowHtml + "<button>신청</button></form></td></tr>";
};

function renderTable()
{
  let tableHtml = '<table class="data">';

  tableHtml = tableHtml + renderHead();

  tableHtml = tableHtml + `<tbody>${couesers.map(renderRow).join("")}</tbody>`

  tableHtml = tableHtml + '<tfoot><tr><th colspan="2" class="tfa">총 학점</th>';

  tableHtml = tableHtml + `<td class="tfb application" colspan="5">${sumCredits(couesers)}</td>`

  tableHtml = tableHtml +  "</tr></tfoot></table>";

  return tableHtml;
}

document.querySelector("#table").innerHTML = renderTable();
//
