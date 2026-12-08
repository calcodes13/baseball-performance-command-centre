const model = { profile: {}, checkins: [], workouts: { monday: {}, tuesday: {}, thursday: {}, saturday: {} } }; 
const ex = {
  monday: [
    {
      id: "broad_jumps",
      name: "Broad Jumps",
      instructions: "Explode forward as far as possible and stick the landing.",
      sets: 5,
      type: "reps"
    },
    {
      id: "skater_bounds",
      name: "Skater Bounds",
      instructions: "Jump laterally and land under control on the opposite leg.",
      sets: 3,
      type: "reps"
    },
    {
      id: "bulgarian_split_squat",
      name: "Bulgarian Split Squat",
      instructions: "Rear foot elevated. Lower under control and drive up strongly.",
      sets: 4,
      type: "reps"
    }
  ],

  tuesday: [
    {
      id: "pullups",
      name: "Pull-Ups",
      instructions: "Pull chest toward the bar using a full range of motion.",
      sets: 5,
      type: "reps"
    },
    {
      id: "chinups",
      name: "Chin-Ups",
      instructions: "Underhand grip. Pull until chin clears the bar.",
      sets: 3,
      type: "reps"
    }
  ],

  thursday: [
    {
      id: "conditioning",
      name: "Conditioning Session",
      instructions: "Record your conditioning activity, duration and effort.",
      sets: 1,
      type: "activity"
    }
  ],

  saturday: [
    {
      id: "sprint10",
      name: "10m Sprints",
      instructions: "Accelerate maximally from a standing start.",
      sets: 4,
      type: "time"
    }
  ]
};
function showTab(id) { document.querySelectorAll('.tab').forEach(t => t.classList.remove('active')); document.getElementById(id).classList.add('active') } function build() { let w = document.getElementById('workouts'); Object.entries(ex).forEach(([day, list]) => { let d = document.createElement('details'); d.innerHTML = '<summary>' + day.toUpperCase() + '</summary>'; list.forEach(e => { let c = document.createElement('div'); c.className = 'exercise'; c.innerHTML = '<b>' + e + '</b><br>Set1<input data-k="' + day + '_' + e + '_1">Set2<input data-k="' + day + '_' + e + '_2">Set3<input data-k="' + day + '_' + e + '_3">Notes<textarea data-k="' + day + '_' + e + '_notes"></textarea><label><input type="checkbox" data-k="' + day + '_' + e + '_done"> Complete</label>'; d.appendChild(c) }); w.appendChild(d) }); load(); document.querySelectorAll('input,textarea').forEach(el => el.addEventListener('input', save)) } function save() { document.querySelectorAll('[data-k],#weight,#sleep,#energy,#shoulder,#forearm,#notes').forEach(e => localStorage.setItem(e.dataset?.k || e.id, e.type === 'checkbox' ? e.checked : e.value)); document.getElementById('saveStatus').innerText = 'Saved'; update() } function load() { document.querySelectorAll('[data-k],#weight,#sleep,#energy,#shoulder,#forearm,#notes').forEach(e => { let v = localStorage.getItem(e.dataset?.k || e.id); if (v !== null) { if (e.type === 'checkbox') e.checked = v === 'true'; else e.value = v } }); update() } function update() { let sleep = +sleepEl().value || 0, en = +energy.value || 0, sh = +shoulder.value || 0, fo = +forearm.value || 0; let r = Math.max(0, Math.round((sleep + en) * 5 - sh * 3 - fo * 3 + 30)); readiness.innerText = r; kpiWeight.innerText = weight.value || '-'; kpiShoulder.innerText = sh; kpiForearm.innerText = fo; let total = document.querySelectorAll('[type=checkbox][data-k]').length; let done = [...document.querySelectorAll('[type=checkbox][data-k]')].filter(x => x.checked).length; compliance.innerText = total ? Math.round(done / total * 100) : 0; let od = new Date('2027-04-01'); countdown.innerText = Math.ceil((od - new Date()) / 86400000) + ' days' } function sleepEl() { return document.getElementById('sleep') } function generateReport() {
    report.value = `BASEBALL PERFORMANCE REPORT
Weight: ${weight.value}
Readiness: ${readiness.innerText}
Compliance: ${compliance.innerText}%
Shoulder: ${shoulder.value}/10
Forearm: ${forearm.value}/10
Notes: ${notes.value}`;
} build();