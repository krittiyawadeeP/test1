// ====================================================================
// Starter Script: Workshop TCAS Study Planner (ฉบับกระชับสำหรับมือใหม่)
// เป้าหมาย: ทำทีละด่าน (ด่าน 1 -> 5) เซฟแล้วรีเฟรชดูผลทุกด่าน!
// ====================================================================
console.log("TCAS Study Planner เชื่อมติดแล้ว!");

// ชื่อ Key สำหรับเก็บข้อมูลใน LocalStorage
const STORAGE_KEY = "tcas_planner_lite";

// --------------------------------------------------------------------
// จับคู่ Element จากหน้า HTML มารอไว้ให้พร้อมเขียน Logic ทันที
// --------------------------------------------------------------------
const themeBtn = document.querySelector("#themeBtn");

const summaryCard = document.querySelector("#summaryCard");
const statusBadge = document.querySelector("#statusBadge");
const progressFill = document.querySelector("#progressFill");
const doneCountEl = document.querySelector("#doneCount");
const totalCountEl = document.querySelector("#totalCount");
const progressPercentEl = document.querySelector("#progressPercent");
const statusMsg = document.querySelector("#statusMsg");

const planForm = document.querySelector("#planForm");
const planInput = document.querySelector("#planInput");
const errorMsg = document.querySelector("#errorMsg");

const clearAllBtn = document.querySelector("#clearAllBtn");
const planList = document.querySelector("#planList");

// ข้อมูลเริ่มต้นแบบ Array (เดี๋ยวด่าน 5 ค่อยอัปเกรดให้โหลดจาก LocalStorage!)
let plansJson = localStorage.getItem(STORAGE_KEY);
let plans = JSON.parse(plansJson)
if (plans === null) {
  plans = [
    { title: "ทบทวน TGAT ภาษาอังกฤษ", done: true },
    { title: "ฝึกทำโจทย์ A-Level คณิต บทที่ 1", done: false }
  ];

}











// ====================================================================
// ด่าน 1 (10 นาที): ปุ่มสลับโหมดสี (Dark Mode)
// โจทย์: พอกดปุ่ม themeBtn ให้สลับคลาส "dark-mode" บน document.body
// ====================================================================
// TODO 1: เขียน addEventListener("click", ...) ให้ themeBtn
// คำใบ้:
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.querySelector(".dark-mode"))
    themeBtn.textContent = "lght-mode";
  else
    themeBtn.textContent = "dark-mode";
});


// ====================================================================
// ด่าน 2 (20 นาที): วาดรายการ + นับจำนวนบทที่อ่านจบ + คำนวณ %
// และ ด่าน 3 (15 นาที): ใส่ if / else if / else เปลี่ยนสีการ์ดสรุปตาม %
// ====================================================================
function renderList() {
  planList.innerHTML = "";
  let doneCount = 0;

  if (plans.length === 0) {
    planList.innerHTML = `<li class="empty-state">ยังไม่มีแผนอ่านหนังสือ — ลองเพิ่มหัวข้อแรกด้านบนได้เลย!</li>`;
  }

  // วนลูปวาดทีละรายการ + นับจำนวนบทที่อ่านจบแล้ว
  plans.forEach((item, index) => {
    if (item.done) {
      doneCount = doneCount + 1;
    }

    const li = document.createElement("li");
    li.className = item.done ? "plan-item is-done" : "plan-item";
    li.innerHTML = `
      <label class="plan-left">
        <input type="checkbox" ${item.done ? "checked" : ""} />
        <span class="plan-title"></span>
      </label>
      <button type="button" class="btn-brutal danger small">ลบ</button>
    `;

    li.querySelector(".plan-title").textContent = item.title;
    li.querySelector('input[type="checkbox"]').addEventListener("change", () => {
      togglePlan(index);
    });
    li.querySelector("button").addEventListener("click", () => {
      deletePlan(index);
    });

    planList.appendChild(li);
  });

  // TODO 2.2: คำนวณเปอร์เซ็นต์ และอัปเดตตัวเลข + หลอด Progress Bar
  const total = plans.length;
  let percent = 0;
  if (total > 0) {
    percent = Math.round((doneCount / total) * 100)
    //คำนวณเปอร์เซ็นต์ (ถ้า total > 0 ให้ใช้ Math.round((doneCount / total) * 100))
  }
  doneCountEl.textContent = doneCount;
  progressFill.style.width = `${percent}%`
  totalCountEl.textContent = total;
  //แล้วอัปเดตข้อความที่ doneCountEl, totalCountEl, progressPercentEl
  // และยืดหลอดสีเขียวด้วย progressFill.style.width = `${percent}%`



  // TODO 3 (ด่าน 3): เขียนเงื่อนไข if / else if / else เปลี่ยนสี summaryCard
  //   - ถ้า total === 0   -> คลาส "card summary-card status-start" (สีฟ้า: เริ่มวางแผนเลย!)
  //   - ถ้า percent === 100 -> คลาส "card summary-card status-done" (สีเขียว: อ่านครบ 100%!)
  //   - ถ้า percent >= 50 -> คลาส "card summary-card status-mid" (สีเหลือง: เกินครึ่งทางแล้ว!)
  //   - นอกนั้น (else)     -> คลาส "card summary-card status-start" (สีฟ้า: กำลังสะสมพลัง)
  if (total === 0) {
    summaryCard.className = "card summary-card status-start";
    statusBadge.textContent = "📚 เริ่มวางแผนเลย!";
    statusMsg.textContent = "เพิ่มหัวข้อแรกที่ต้องอ่านด้านบนได้เลย";
  }
  // else if (_____) {
  // } else if (___) {
  // } else {
  // }
}



// ====================================================================
// ด่าน 4 (25 นาที): ฟอร์มเพิ่มแผน (submit + ดักช่องว่าง), ติ๊กจบ & ลบ
// ====================================================================
// TODO 4.1: ดัก Event "submit" บน planForm
planForm.addEventListener("submit", (e) => {
  //   1) e.preventDefault() และล้าง errorMsg.textContent = ""
  e.preventDefault();
  errorMsg.textContent = "";
  //   2) อ่านค่า planInput.value.trim() เก็บไว้ในตัวแปร  title
  let title = planInput.value.trim();
  if (title === "") {
    errorMsg.textContent = "error";
    return;
  }
  plans.push({ title: title, done: false });
  savePlans();
  renderList();
  console.log(plans);



  //   3) ดักช่องว่าง: ถ้า title === "" แสดงข้อความใน errorMsg แล้ว return
  //   4) เพิ่มเข้า Array ด้วย plans.push({ title: title, done: false })
  //   5) เรียก renderList() + ล้างช่องกรอก
});


// TODO 4.2: เขียนฟังก์ชันติ๊กจบ togglePlan(index) และ ลบ deletePlan(index)
function togglePlan(index) {
  //  1) สลับ true <-> false ด้วย ! 
  //     plan[index].done = ________;   คำใบ้  A=!A;

  //  2) แล้วเรียก renderList()

  plans[index].done = !plans[index].done;
  savePlans();
  renderList();
}

function deletePlan(index) {
  plans.splice(index, 1);
  savePlans();
  renderList();
  // ลบออก 1 ชิ้นด้วย plans.splice(index, 1) แล้วเรียก renderList()
}


// ====================================================================
// ด่าน 5 (15 นาที): ใส่พลัง LocalStorage + JSON & ปุ่มล้างทั้งหมด!
// ====================================================================
// TODO 5.1: สร้างฟังก์ชัน savePlans() ที่ใช้ localStorage.setItem + JSON.stringify
//           แล้วเอาไปเรียกในจุดที่เพิ่มแผน ติ๊กจบ ลบ และล้างทั้งหมด
function savePlans() {
  localStorage.setItem(STORAGE_KEY,JSON.stringify(plans));
}

clearAllBtn.addEventListener("click",()=>{
plans = [];
savePlans();
renderList();
})
// TODO 5.2: แก้บรรทัด let plans ด้านบนให้โหลดค่าเก่าจาก localStorage.getItem + JSON.parse
// TODO 5.3: ผูกปุ่ม clearAllBtn ให้ล้าง Array เป็น [] -> เซฟ -> เรียก renderList()


// renderList();คือการเรียกแสดงผลครั้งแรกตอนเปิดหน้าเว็บ
renderList();
