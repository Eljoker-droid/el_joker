// جدول الإجازات الافتراضي حسب طلبك
const defaultDaysOff = {
  "السبت": ["شروق", "احمد علي", "حبيبة"],
  "الأحد": ["بيشوي عاطف", "اميل", "جوفاني", "مارتينا"],
  "الاثنين": ["كرستين", "سيد", "سهير", "احمد شعبان"],
  "الثلاثاء": ["سامر", "عظيمة", "مورين", "شهد", "يسرا"],
  "الأربعاء": ["مدحت", "حمدي", "احمد هاشم"],
  "الخميس": ["مصطفي", "رحمة"],
  "الجمعة": ["جورج", "عبدالمنعم", "عبدالرحمن", "بيشوي اشرف"]
};
const weekDays = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

// بيانات الموظفين (مع خيارات الشيفتات)
let allEmployees = [
  { name: "شروق", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "سهير", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "كرستين", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "حبيبة", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "يسرا", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "مارتينا", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "رحمة", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "مورين", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "شهد", gender: "female", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "حمدي", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "بيشوي اشرف", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "سامر", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "سيد", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "عظيمة", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "بيشوي عاطف", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "احمد هاشم", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "اميل", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "عبد الرحمن", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "مصطفي", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "مدحت", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "احمد شعبان", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "احمد علي", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "جورج", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "عبدالمنعم", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] },
  { name: "جوفاني", gender: "male", shifts: { morning: true, between: true, evening: true }, daysOff: [] }
];

// عند أول تحميل: ضبط أيام الإجازة الافتراضية
allEmployees.forEach(emp => {
  emp.daysOff = weekDays.filter(day => defaultDaysOff[day]?.includes(emp.name));
  emp.active = true;
});

// سجل لعدد الورديات لكل موظف خلال الأسبوع (سنظل نتبعها لكن بدون حد أقصى)
const employeeShiftCount = new Map();
// سجل للمناطق التي عمل بها الموظف في اليوم الحالي (لضمان منطقة واحدة فقط)
const employeeDailyArea = new Map();

// تعريف مناطق العمل ومتطلباتها لكل شيفت
const areasConfig = {
  'صحي سيدات': {
    morning: { females: 1, males: 0, any: 0 },
    between: { females: 1, males: 0, any: 0 },
    evening: { females: 1, males: 0, any: 0 }
  },
  'صحي رجال': {
    morning: { females: 0, males: 1, any: 0 },
    between: { females: 0, males: 1, any: 0 },
    evening: { females: 0, males: 1, any: 0 }
  },
  'بوابة المجمع': {
    morning: { females: 0, males: 0, any: 1 },
    between: { females: 0, males: 0, any: 1 },
    evening: { females: 0, males: 0, any: 2 }
  },
  'حمام الميكي': {
    morning: { females: 0, males: 0, any: 1 },
    between: { females: 0, males: 0, any: 1 },
    evening: { females: 0, males: 0, any: 1 }
  },
  'حمام الفاميلي': {
    morning: { females: 0, males: 0, any: 1 },
    between: { females: 0, males: 0, any: 1 },
    evening: { females: 0, males: 0, any: 1 }
  },
  'قطاع الاوليمبي': {
    morning: { females: 0, males: 0, any: 2 },
    between: { females: 0, males: 0, any: 2 },
    evening: { females: 0, males: 0, any: 3 }
  }
};

// دالة لخلط المصفوفة (Fisher-Yates shuffle)
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// دالة لاختيار موظفين لمنطقة معينة في شيفت معين
function selectEmployeesForArea(
  availableEmployeesForShift,
  areaName,
  shiftName,
  dayNumber
) {
  const requirements = areasConfig[areaName][shiftName];
  let selectedEmployees = [];
  let candidates = shuffleArray([...availableEmployeesForShift]);
  const weekDay = weekDays[(dayNumber - 1) % 7];

  // اختيار الإناث
  for (let i = 0; i < requirements.females; i++) {
    const candidateIndex = candidates.findIndex(emp =>
      emp.active &&
      emp.gender === 'female' &&
      emp.shifts[shiftName] &&
      !emp.daysOff.includes(weekDay) &&
      !employeeDailyArea.has(emp.name)
    );
    if (candidateIndex !== -1) {
      selectedEmployees.push(candidates[candidateIndex]);
      employeeDailyArea.set(candidates[candidateIndex].name, areaName);
      candidates.splice(candidateIndex, 1);
    }
  }
  // اختيار الذكور
  for (let i = 0; i < requirements.males; i++) {
    const candidateIndex = candidates.findIndex(emp =>
      emp.active &&
      emp.gender === 'male' &&
      emp.shifts[shiftName] &&
      !emp.daysOff.includes(weekDay) &&
      !employeeDailyArea.has(emp.name)
    );
    if (candidateIndex !== -1) {
      selectedEmployees.push(candidates[candidateIndex]);
      employeeDailyArea.set(candidates[candidateIndex].name, areaName);
      candidates.splice(candidateIndex, 1);
    }
  }
  // اختيار أي موظف
  for (let i = 0; i < requirements.any; i++) {
    const candidateIndex = candidates.findIndex(emp =>
      emp.active &&
      emp.shifts[shiftName] &&
      !emp.daysOff.includes(weekDay) &&
      !employeeDailyArea.has(emp.name)
    );
    if (candidateIndex !== -1) {
      selectedEmployees.push(candidates[candidateIndex]);
      employeeDailyArea.set(candidates[candidateIndex].name, areaName);
      candidates.splice(candidateIndex, 1);
    }
  }
  return selectedEmployees;
}

function generateDayTable(day) {
  employeeDailyArea.clear();
  let currentEmployeesForDay = shuffleArray([...allEmployees]);
  const dailySchedule = { morning: {}, between: {}, evening: {} };

  for (const shift of ['morning', 'between', 'evening']) {
    let availableForCurrentShift = shuffleArray([...allEmployees]);
    dailySchedule[shift] = {};
    for (const areaName in areasConfig) {
      const requiredCountForArea = areasConfig[areaName][shift].females + areasConfig[areaName][shift].males + areasConfig[areaName][shift].any;
      if (requiredCountForArea > 0) {
        const assignedToArea = selectEmployeesForArea(
          availableForCurrentShift,
          areaName,
          shift,
          day
        );
        dailySchedule[shift][areaName] = assignedToArea;
        assignedToArea.forEach(emp => {
          const index = availableForCurrentShift.findIndex(e => e.name === emp.name);
          if (index !== -1) {
            availableForCurrentShift.splice(index, 1);
          }
        });
      }
    }
  }

  let tableRowsHtml = '';
  for (const shift of ['morning', 'between', 'evening']) {
    tableRowsHtml += `<tr><td>${shift === 'morning' ? 'صباحي' : shift === 'between' ? 'بيتوين' : 'مسائي'}</td>`;
    let areaCellsHtml = '';
    for (const areaName in areasConfig) {
      const assigned = dailySchedule[shift][areaName] || [];
      areaCellsHtml += `<td class="area-cell">
        <strong>${areaName}</strong>
        <span>${assigned.map(e => e.name).join(" - ") || 'لا يوجد موظفين'}</span>
      </td>`;
    }
    tableRowsHtml += areaCellsHtml + '</tr>';
  }

  return `
    <div class="table-container">
      <table>
        <caption>${weekDays[(day - 1) % 7]}</caption>
        <thead>
          <tr>
            <th>الشيفت</th>
            ${Object.keys(areasConfig).map(area => `<th>${area}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${tableRowsHtml}
        </tbody>
      </table>
    </div>
    <br>
  `;
}

function generateWeekSchedule() {
  employeeShiftCount.clear();
  let html = '';
  for (let i = 1; i <= 7; i++) {
    html += generateDayTable(i);
  }
  document.getElementById("week-tables").innerHTML = html;
}

// ====================================================================
// عناصر DOM والتفاعلات
// ====================================================================

const splashScreen = document.getElementById("splash");
const mainScreen = document.getElementById("main");
const scheduleScreen = document.getElementById("schedule");
const toggleButton = document.getElementById("toggle");
const backButton = document.getElementById("backButton");
const manageEmployeesBtn = document.getElementById("manage-employees");
const employeeModal = document.getElementById("employee-modal");
const closeModal = document.getElementById("close-modal");
const employeeForm = document.getElementById("employee-form");
const saveEmployeesBtn = document.getElementById("save-employees");

// عرض splash لمدة 5 ثواني
window.onload = () => {
  const img = new Image();
  img.src = 'family.png';
  img.onload = () => {
    setTimeout(() => {
      splashScreen.style.opacity = "0";
      setTimeout(() => {
        splashScreen.style.display = "none";
        mainScreen.style.display = "flex";
      }, 1000);
    }, 5000);
  };
};

// نافذة إدارة الموظفين
manageEmployeesBtn.onclick = () => {
  renderEmployeeForm();
  employeeModal.style.display = "block";
};
closeModal.onclick = () => { employeeModal.style.display = "none"; };
window.onclick = (e) => { if (e.target === employeeModal) employeeModal.style.display = "none"; };

// رسم نموذج الموظفين
function renderEmployeeForm() {
  employeeForm.innerHTML = "";
  allEmployees.forEach((emp, idx) => {
    const row = document.createElement("div");
    row.className = "employee-row";
    row.innerHTML = `
      <input type="checkbox" id="emp-active-${idx}" ${emp.active !== false ? "checked" : ""}>
      <label for="emp-active-${idx}">${emp.name}</label>
      <span class="shift-checkboxes">
        <label><input type="checkbox" id="emp-morning-${idx}" ${emp.shifts.morning ? "checked" : ""}>صباحي</label>
        <label><input type="checkbox" id="emp-between-${idx}" ${emp.shifts.between ? "checked" : ""}>بيتوين</label>
        <label><input type="checkbox" id="emp-evening-${idx}" ${emp.shifts.evening ? "checked" : ""}>مسائي</label>
      </span>
      <select id="emp-daysOff-${idx}" class="day-off-select" multiple>
        ${weekDays.map(day => `<option value="${day}" ${emp.daysOff.includes(day) ? "selected" : ""}>${day}</option>`).join("")}
      </select>
    `;
    employeeForm.appendChild(row);
  });
}

// حفظ التعديلات
saveEmployeesBtn.onclick = () => {
  allEmployees.forEach((emp, idx) => {
    emp.active = document.getElementById(`emp-active-${idx}`).checked;
    emp.shifts.morning = document.getElementById(`emp-morning-${idx}`).checked;
    emp.shifts.between = document.getElementById(`emp-between-${idx}`).checked;
    emp.shifts.evening = document.getElementById(`emp-evening-${idx}`).checked;
    const select = document.getElementById(`emp-daysOff-${idx}`);
    emp.daysOff = Array.from(select.selectedOptions).map(opt => opt.value);
  });
  employeeModal.style.display = "none";
};

// عند الضغط على زر on/off (التحويل إلى جدول)
toggleButton.onclick = () => {
  toggleButton.classList.add("on");
  toggleButton.textContent = "ON";
  setTimeout(() => {
    mainScreen.style.display = "none";
    scheduleScreen.style.display = "block";
    backButton.style.display = "block";
    generateWeekSchedule();
  }, 3000);
};

// عند الضغط على زر العودة من الجدول
backButton.onclick = () => {
  scheduleScreen.style.display = "none";
  mainScreen.style.display = "flex";
  toggleButton.classList.remove("on");
  toggleButton.textContent = "OFF";
  document.getElementById("week-tables").innerHTML = "";
  backButton.style.display = "none";
};