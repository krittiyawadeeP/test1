# โพยพิมพ์สดหน้าห้อง (Instructor Live-Code Cheat Sheet)
**ไฟล์ที่ใช้พิมพ์สด:** `workshop_tcas_planner_lite/starter/script.js`

> **วิธีใช้โพยนี้:** เปิดหน้าต่างนี้ค้างไว้บนจอที่ 2 / มือถือ / iPad (หรือปรินต์วางข้างคีย์บอร์ด) แล้วพิมพ์ตามทีละด่าน **ด่าน 1 → 5** จบด่านไหนกด **`Ctrl + S`** แล้วสลับไปดูผลบนหน้าเว็บทันที!

---

## ด่าน 1: ปุ่มสลับโหมดมืด (Dark Mode) — 10 นาที
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 1` (ประมาณบรรทัด 45)

**พูดสั้นๆ:** *"เริ่มจากท่าที่คุ้นมือเมื่อเช้าเลยครับ กดปุ่ม `themeBtn` แล้วสลับคลาส `dark-mode` + เช็กด้วย `classList.contains` เพื่อเปลี่ยนข้อความปุ่ม"*

```js
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  themeBtn.textContent = isDark ? "☀️ โหมดสว่าง" : "🌙 โหมดมืด";
});
```

- **กดทดสอบ:** คลิกปุ่ม `🌙 โหมดมืด` → จอมืด + ปุ่มเปลี่ยนเป็น `☀️ โหมดสว่าง`
- **เช็กห้อง:** *"ใครจอมืดได้แล้ว พิมพ์ 1!"*

---

## ด่าน 2: วาดรายการด้วย `.forEach()` + คำนวณ `%` + ยืดหลอด Progress — 20 นาที
> แบ่งพิมพ์ 2 ช่วงสั้นๆ (พิมพ์ 2A → เซฟดูผลก่อน แล้วค่อยพิมพ์ 2B)

### ช่วง 2A: วาดรายการ `<li>` ขึ้นหน้าจอ
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 2` ในฟังก์ชัน `renderList()` (ประมาณบรรทัด 64)

**พูดสั้นๆ:** *"ใน `renderList()` เราล้างหน้าจอไว้แล้ว ต่อไปวนลูป `plans.forEach` เพื่อนับบทที่อ่านจบ + เสก `<li>` ทีละอันหย่อนลง `planList` ครับ"*

```js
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
```

- **กดทดสอบ (`Ctrl + S`):** ต้องเห็น 2 รายการตัวอย่างโผล่ขึ้นจอ (ข้อแรกมีติ๊กถูก + ขีดฆ่า, ข้อสองยังไม่ติ๊ก)

### ช่วง 2B: คำนวณ `%` + ขยับหลอดสีเขียว
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 2.2` ในฟังก์ชัน `renderList()`

**พูดสั้นๆ:** *"นับจำนวนทั้งหมด `plans.length` แล้วคิด `%` ด้วย `Math.round` (ดัก `total > 0` กันหารศูนย์) จากนั้นสั่งยืดหลอดสีเขียวด้วย `.style.width`"*

```js
  const total = plans.length;
  let percent = 0;
  if (total > 0) {
    percent = Math.round((doneCount / total) * 100);
  }

  doneCountEl.textContent = doneCount;
  totalCountEl.textContent = total;
  progressPercentEl.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
```

- **กดทดสอบ (`Ctrl + S`):** เห็น `อ่านจบแล้ว 1 / 2 บท`, **`50%`**, หลอดสีเขียววิ่งครึ่งหลอด!
- **เช็กห้อง:** *"ใครขึ้น 50% แล้ว พิมพ์ 50!"* *(ให้ TA ก๊อปโค้ดด่าน 2A+2B ส่งลงแชทให้คนตามไม่ทัน)*

---

## ด่าน 3: `if / else if / else` เปลี่ยนสีการ์ดสรุปตาม `%` — 12–15 นาที
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 3` ในฟังก์ชัน `renderList()` (ก่อนปีกกาปิด `}` ของ `renderList`)

**พูดสั้นๆ:** *"พิมพ์ 2 เคสแรกให้ดูก่อน (`total === 0` กับ `percent === 100`) แล้วเดี๋ยวให้เวลา 4 นาทีลองเติม `else if (percent >= 50)` และ `else` เอง!"*

```js
  if (total === 0) {
    summaryCard.className = "card summary-card status-start";
    statusBadge.textContent = "📚 เริ่มวางแผนเลย!";
    statusMsg.textContent = "เพิ่มหัวข้อแรกที่ต้องอ่านด้านบนได้เลย";
  } else if (percent === 100) {
    summaryCard.className = "card summary-card status-done";
    statusBadge.textContent = "🏆 อ่านครบ 100% แล้ว!";
    statusMsg.textContent = "สุดยอดมาก! พร้อมลุยสนามสอบ TCAS แล้ว!";
  } else if (percent >= 50) {
    summaryCard.className = "card summary-card status-mid";
    statusBadge.textContent = "🔥 เกินครึ่งทางแล้ว!";
    statusMsg.textContent = `เหลืออีกแค่ ${total - doneCount} บท สู้ต่ออีกนิดเดียว!`;
  } else {
    summaryCard.className = "card summary-card status-start";
    statusBadge.textContent = "💪 กำลังสะสมพลัง";
    statusMsg.textContent = `ยังเหลืออีก ${total - doneCount} บท ค่อยๆ เก็บทีละบทนะ!`;
  }
```

- **กดทดสอบ (`Ctrl + S`):** ตอนนี้ 1/2 = `50%` การ์ดสรุปต้องเปลี่ยนเป็น **สีเหลือง (`🔥 เกินครึ่งทางแล้ว!`)** ทันที!

---

## ด่าน 4: ฟอร์มเพิ่มแผน + ติ๊กจบ + ลบทีละข้อ — 23–28 นาที

### ช่วง 4A: ฟอร์มเพิ่มแผน (`submit` + ดักช่องว่าง)
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 4.1`

**มุกสอนสด:** *แกล้งยังไม่ใส่ `e.preventDefault();` ก่อน 1 รอบ กดเพิ่มแล้วให้เด็กเห็นหน้ากระพริบหาย → ค่อยเติม `e.preventDefault();` กลับเข้าไป!*

```js
planForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.textContent = "";

  const title = planInput.value.trim();
  if (title === "") {
    errorMsg.textContent = "⚠️ กรุณาพิมพ์หัวข้อที่ต้องอ่านก่อนกดเพิ่มแผนนะ!";
    return;
  }

  plans.push({ title: title, done: false });
  renderList();

  planInput.value = "";
  planInput.focus();
});
```

- **กดทดสอบ:**
  1. กด `+ เพิ่มแผน` ตอนช่องว่าง → ต้องขึ้นตัวแดงเตือน
  2. พิมพ์ `"ฟิสิกส์ บทไฟฟ้า"` แล้วกด Enter → เพิ่มเป็น 3 บท (`1 / 3 = 33%` การ์ดเปลี่ยนเป็นสีฟ้า!)

### ช่วง 4B: ติ๊กจบ (`togglePlan`) & ลบ (`deletePlan`)
**ตำแหน่งที่พิมพ์:** ข้างใน `function togglePlan(index)` และ `function deletePlan(index)` (ใต้ `// TODO 4.2`)

**พูดสั้นๆ:** *"ติ๊กจบใช้เครื่องหมาย `!` สลับค่า `true ↔ false` ส่วนลบใช้ `splice(index, 1)` ตัดออก 1 ชิ้น แล้วสั่ง `renderList()` ใหม่!"*

```js
function togglePlan(index) {
  plans[index].done = !plans[index].done;
  renderList();
}

function deletePlan(index) {
  plans.splice(index, 1);
  renderList();
}
```

- **กดทดสอบ:** ติ๊กถูกให้ครบทุกข้อ → การ์ดเปลี่ยนเป็น **สีเขียว 100%**! แล้วลองกดปุ่ม `ลบ` 1 ข้อ → รายการหาย + `%` อัปเดตทันที!
- *(ให้ TA ก๊อปโค้ดด่าน 4A+4B ส่งลงแชท)*

---

## ด่าน 5: ใส่พลัง `localStorage` + `JSON` & ปุ่มล้างทั้งหมด — 12–16 นาที
> **มีแค่ 4 จุดสั้นๆ ที่ต้องเพิ่ม/แก้!**

### จุดที่ 1: แก้ `let plans` ด้านบนไฟล์ (ประมาณบรรทัด 31) ให้โหลดจาก `localStorage`
*(ลบ `let plans = [...]` เดิม แล้วแก้เป็นชุดนี้)*
```js
const savedRaw = localStorage.getItem(STORAGE_KEY);
let plans = savedRaw
  ? JSON.parse(savedRaw)
  : [
      { title: "ทบทวน TGAT ภาษาอังกฤษ", done: true },
      { title: "ฝึกทำโจทย์ A-Level คณิต บทที่ 1", done: false }
    ];

function savePlans() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
}
```

### จุดที่ 2: เติม `savePlans();` ไว้ก่อน `renderList();` ใน 3 ฟังก์ชันของด่าน 4
1. ใน `planForm.addEventListener("submit", ...)` → ใต้ `plans.push(...)` เติม `savePlans();`
2. ใน `togglePlan(index)` → ใต้ `plans[index].done = ...` เติม `savePlans();`
3. ใน `deletePlan(index)` → ใต้ `plans.splice(index, 1);` เติม `savePlans();`

### จุดที่ 3: ผูกปุ่ม `ล้างทั้งหมด`
**ตำแหน่งที่พิมพ์:** ใต้ `// TODO 5.3` (ก่อนบรรทัดสุดท้าย `renderList();`)
```js
clearAllBtn.addEventListener("click", () => {
  plans = [];
  savePlans();
  renderList();
});
```

- **โมเมนต์ปิดจบ (ทำพร้อมกันทั้งห้อง):**
  1. พิมพ์เพิ่มแผนใหม่ 1 ข้อ + ติ๊กถูก 1 ข้อ
  2. กด **`F12 → Application → Local Storage`** ชี้ให้เด็กดูข้อมูล JSON ที่เก็บจริง
  3. **นับ 1.. 2.. 3.. กด `F5` พร้อมกันทั้งห้อง!** → รายการ + `%` + สีการ์ดยังอยู่ครบ!
  4. ลองกด `ล้างทั้งหมด` แล้วกด `F5` อีกครั้ง → ต้องยังว่างอยู่ (ไม่เด้งตัวอย่างเก่ากลับมา)

---

## สรุปจังหวะ 1 บรรทัด (เผื่อเหลือบดูเร็วๆ)
1. **ด่าน 1:** `themeBtn` → `classList.toggle` + `classList.contains` → **เช็กจอมืด**
2. **ด่าน 2:** `plans.forEach` วาด `<li>` + นับ `doneCount` + `Math.round` + `.style.width` → **เช็ก 50%**
3. **ด่าน 3:** `if / else if / else` เปลี่ยน `summaryCard.className` 3 สี → **เช็กการ์ดเหลือง**
4. **ด่าน 4:** `submit` (`preventDefault`, `trim`, `push`) + `togglePlan` (`!`) + `deletePlan` (`splice`) → **เช็กเพิ่ม-ติ๊ก-ลบ**
5. **ด่าน 5:** `localStorage.getItem`/`JSON.parse` + `savePlans()` 3 จุด + `clearAllBtn` → **นับ 1-2-3 กด F5!**
