const roles = [
  {
    name: "长者用户",
    hint: "推荐慢节奏、重陪伴课程，支持语音交互与社区活动优先提醒。",
    courses: ["书法入门（30分钟）", "声乐慢唱（25分钟）", "传统手工（40分钟）"],
  },
  {
    name: "家长/儿童",
    hint: "推荐趣味创意课程 + 德育互动任务，家长可实时查看成长记录。",
    courses: ["创意手工（20分钟）", "传统美学启蒙（25分钟）", "童声合唱（20分钟）"],
  },
  {
    name: "社区运营",
    hint: "管理课程排期、活动报名、跨龄配对与安全记录。",
    courses: ["本周活动排期管理", "志愿者签到管理", "社区展演策划模板"],
  },
];

const activities = ["周六跨龄书画共创", "非遗手工体验日", "老少合唱快闪", "重阳敬老公益展演"];
const pairings = ["王阿姨（书法） × 李小朋友（插画）", "张爷爷（手工） × 陈小朋友（创意）", "赵老师（声乐） × 林小朋友（钢琴）"];

let roleIndex = 0;
let points = Number(localStorage.getItem("points") || 0);
let works = JSON.parse(localStorage.getItem("works") || "[]");

const activeRoleName = document.getElementById("activeRoleName");
const activeRoleHint = document.getElementById("activeRoleHint");
const courseList = document.getElementById("courseList");
const activitySelect = document.getElementById("activitySelect");
const pointsEl = document.getElementById("points");
const treeLevel = document.getElementById("treeLevel");
const workList = document.getElementById("workList");
const chatBox = document.getElementById("chatBox");

function renderRole() {
  const role = roles[roleIndex];
  activeRoleName.textContent = role.name;
  activeRoleHint.textContent = role.hint;
  courseList.innerHTML = role.courses.map((c) => `<li>${c}</li>`).join("");
}

function renderActivities() {
  activitySelect.innerHTML = activities.map((a) => `<option>${a}</option>`).join("");
}

function renderPoints() {
  pointsEl.textContent = points;
  treeLevel.textContent = points < 50 ? "幼苗" : points < 120 ? "抽枝" : points < 240 ? "花开" : "硕果";
  localStorage.setItem("points", String(points));
}

function renderWorks() {
  workList.innerHTML = works
    .slice()
    .reverse()
    .map((w) => `<li><strong>${w.title}</strong>：${w.desc}</li>`)
    .join("");
}

function botReply(text) {
  const qa = [
    { k: "课程", a: "我已为你推荐本周热门课程，建议先体验9.9元跨龄体验课。" },
    { k: "活动", a: "本周六有跨龄书画共创，适合首次参与，建议立即报名。" },
    { k: "价格", a: "当前套餐有体验课9.9元、银发包99元/月、稚蕊包149元/月。" },
  ];
  const hit = qa.find((i) => text.includes(i.k));
  return hit ? hit.a : "收到～我建议你先完成一次体验课，再参与社区活动，效果最好。";
}

function addChat(sender, content) {
  const div = document.createElement("div");
  div.className = "chat-item";
  div.innerHTML = `<strong>${sender}：</strong>${content}`;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

document.getElementById("roleSwitchBtn").addEventListener("click", () => {
  roleIndex = (roleIndex + 1) % roles.length;
  renderRole();
});

document.getElementById("matchBtn").addEventListener("click", () => {
  const result = pairings[Math.floor(Math.random() * pairings.length)];
  document.getElementById("matchResult").textContent = `匹配成功：${result}`;
  points += 8;
  renderPoints();
});

document.getElementById("activityForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("contactInput").value.trim();
  const act = activitySelect.value;
  document.getElementById("activityResult").textContent = `报名成功：${name} 已预约「${act}」`;
  points += 6;
  renderPoints();
  e.target.reset();
});

document.getElementById("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = document.getElementById("chatInput").value.trim();
  if (!text) return;
  addChat("你", text);
  addChat("小沐", botReply(text));
  document.getElementById("chatInput").value = "";
});

document.getElementById("learnBtn").addEventListener("click", () => {
  points += 10;
  renderPoints();
});

document.getElementById("shareBtn").addEventListener("click", () => {
  points += 5;
  renderPoints();
});

document.getElementById("workForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("workTitle").value.trim();
  const desc = document.getElementById("workDesc").value.trim();
  works.push({ title, desc });
  localStorage.setItem("works", JSON.stringify(works));
  renderWorks();
  points += 12;
  renderPoints();
  e.target.reset();
});

document.querySelectorAll(".buy").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    document.getElementById("orderResult").textContent = `已下单：${plan}（演示模式）`;
  });
});

renderRole();
renderActivities();
renderPoints();
renderWorks();
addChat("小沐", "你好呀，我是小沐。你可以问我：课程、活动、价格。");
