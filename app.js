const optionScores = {
  A: { E: 1, J: 1, F: 1, S: 1 },
  B: { I: 1, P: 1, T: 1, N: 1 },
  C: { E: 0.5, I: 0.5, J: 0.5, P: 0.5, T: 0.5, F: 0.5, S: 0.5, N: 0.5 },
  D: { E: 1, P: 1, T: 1, S: 1 }
};

const questions = [
  {
    scenario: "周末社交局",
    title: "周末朋友约你出门聚餐，你的第一反应是？",
    answers: [
      ["A", "冲！终于能社交充电，还能拍朋友圈"],
      ["B", "婉拒，宅家刷剧吃外卖，社交太费电"],
      ["C", "纠结10分钟，最后答应但全程划水"],
      ["D", "让朋友来家里聚，既社交又不折腾"]
    ]
  },
  {
    scenario: "办公室卷度检测",
    title: "看到同事内卷加班，你会？",
    answers: [
      ["A", "卷回去！不能被比下去，卷赢才有安全感"],
      ["B", "摆烂到底，到点就走，内卷与我无关"],
      ["C", "表面摆烂，私下偷偷摸鱼赶进度（伪卷选手）"],
      ["D", "劝同事别卷，一起摸鱼喝奶茶"]
    ]
  },
  {
    scenario: "精神内耗雷达",
    title: "刷到“当代年轻人精神内耗现状”的帖子，你？",
    answers: [
      ["A", "对号入座，越看越焦虑，emo半小时"],
      ["B", "划走，关我屁事，主打一个没心没肺"],
      ["C", "评论“世另我”，然后继续刷下一条"],
      ["D", "收藏帖子，打算明天开始调整心态（至今没看）"]
    ]
  },
  {
    scenario: "陌生人交流测试",
    title: "陌生人向你问路，你会？",
    answers: [
      ["A", "详细指路，甚至怕对方走丢，亲自带一段"],
      ["B", "直接说“不知道”，快速走开，避免多交流"],
      ["C", "打开手机地图，一步步教对方，不多废话"],
      ["D", "犹豫一下，说“大概在那边”，然后赶紧溜走"]
    ]
  },
  {
    scenario: "领导加活时刻",
    title: "领导突然给你加活，还说“年轻人多锻炼”，你内心OS是？",
    answers: [
      ["A", "好的领导！一定好好干，争取表现"],
      ["B", "你没事吧？拿锻炼当借口，不想干但不敢说"],
      ["C", "表面答应，私下磨洋工，能拖就拖"],
      ["D", "直接说“手头活没干完”，委婉拒绝"]
    ]
  },
  {
    scenario: "朋友emo售后",
    title: "朋友向你吐槽emo事，你通常会？",
    answers: [
      ["A", "共情拉满，陪对方吐槽，一起骂坏人"],
      ["B", "手足无措，只会说“别难过了”“加油”"],
      ["C", "转移话题，说点搞笑的，帮对方缓解情绪"],
      ["D", "分析问题，给对方提一堆建议（主打一个理性）"]
    ]
  },
  {
    scenario: "无效社交现场",
    title: "面对“无效社交”（比如不熟的人聚餐），你会？",
    answers: [
      ["A", "全程配合，哪怕尴尬也要维持表面和谐"],
      ["B", "直接缺席，不在乎别人怎么看"],
      ["C", "去了但全程低头玩手机，不参与话题"],
      ["D", "主动找话题，试图把无效社交变有效"]
    ]
  },
  {
    scenario: "情绪垃圾处理站",
    title: "当你有负面情绪时，会怎么释放？",
    answers: [
      ["A", "找朋友倾诉，说出来就好了"],
      ["B", "一个人待着，听歌、发呆，自己消化"],
      ["C", "疯狂消费、吃美食，用快乐掩盖难过"],
      ["D", "运动、打游戏，转移注意力"]
    ]
  },
  {
    scenario: "朋友圈攀比免疫力",
    title: "看到别人晒奢侈品、旅行照，你会？",
    answers: [
      ["A", "羡慕，默默努力，争取也能拥有"],
      ["B", "不屑，觉得都是装的，自己过得也很好"],
      ["C", "跟风点赞，内心毫无波澜"],
      ["D", "研究对方的生活，默默参考（不攀比，纯好奇）"]
    ]
  },
  {
    scenario: "周末使用方式",
    title: "周末在家，你大概率会？",
    answers: [
      ["A", "安排得满满当当：健身、学习、做家务，不浪费时间"],
      ["B", "彻底摆烂，睡一天，不吃不喝不社交"],
      ["C", "半摆半卷：刷会儿剧，再学10分钟（自我安慰）"],
      ["D", "约朋友短途出行，放松又不折腾"]
    ]
  },
  {
    scenario: "边界感挑战",
    title: "当别人对你提出不合理要求时，你会？",
    answers: [
      ["A", "不好意思拒绝，硬着头皮答应，自己委屈"],
      ["B", "直接拒绝，不留情面，主打一个自我"],
      ["C", "找借口推脱，既不答应也不冒犯"],
      ["D", "看关系，关系好就答应，关系一般就拒绝"]
    ]
  },
  {
    scenario: "工位断舍离",
    title: "你对“断舍离”的态度是？",
    answers: [
      ["A", "严格执行，没用的东西果断扔，追求极简"],
      ["B", "嘴上说断舍离，实际啥都舍不得扔（囤积症晚期）"],
      ["C", "偶尔整理，扔一点没用的，大部分留着"],
      ["D", "不整理，乱并快乐着，自己能找到就行"]
    ]
  },
  {
    scenario: "会议发言环节",
    title: "开会时，领导问谁有意见，你会？",
    answers: [
      ["A", "积极发言，说出自己的想法，不怕反驳"],
      ["B", "低头沉默，生怕被点名，多一事不如少一事"],
      ["C", "看别人都不发言，自己也不说话，跟风沉默"],
      ["D", "等别人发言后，补充自己的观点，不抢风头"]
    ]
  },
  {
    scenario: "容貌焦虑突袭",
    title: "面对“容貌焦虑”，你会？",
    answers: [
      ["A", "疯狂护肤、化妆、减肥，努力变好看"],
      ["B", "摆烂，接受自己的样子，颜值无所谓"],
      ["C", "偶尔焦虑，看到好看的人会emo，转头就忘"],
      ["D", "接受不完美，专注提升内在，颜值只是加分项"]
    ]
  },
  {
    scenario: "理想人生选择题",
    title: "如果可以选择，你更想过哪种生活？",
    answers: [
      ["A", "忙碌充实，有目标、有追求，实现自我价值"],
      ["B", "躺平摆烂，有钱有闲，不用上班，快乐就好"],
      ["C", "半躺半卷，有工作但不内卷，有休息但不摆烂"],
      ["D", "自由随性，不用被规则束缚，想做什么就做什么"]
    ]
  }
];

const results = {
  socialBoss: {
    title: "社交卷王·职场显眼包天花板",
    tags: ["职场显眼包", "社交天花板", "内卷发起人", "卷王本王"],
    detail:
      "你是典型的积极入世卷王，社交牛掰到能 hold 住任何场面，对生活和工作卷得明明白白。既有感性共情的柔软，又有现实清醒的狠劲，想要的就拼尽全力去抢。社会学角度，你是群体里的气氛发动机和卷王引领者，但偶尔会因为太在意别人眼光，偷偷陷入内耗。",
    punchline: "卷不是目的，卷赢才是！社交不是负担，碾压全场才是！"
  },
  chillHome: {
    title: "躺平佛系·宅家摆烂天花板",
    tags: ["宅家焊死星人", "摆烂界天花板", "情绪稳定到冷漠", "反内卷战士"],
    detail:
      "你是当代躺平界的标杆人物，社交在你眼里就是无效内耗，宅家才是人生归宿。生活随性到没计划，理性清醒到看透一切，内卷、攀比跟你半毛钱关系没有。心理学上更像内倾型理性主导者，负面情绪自己消化，偶尔冷到让人以为你不近人情。",
    punchline: "别卷我，别找我，宅家摆烂才是人间极乐，谁卷谁输！"
  },
  switchPlayer: {
    title: "半卷半摆·精神分裂式选手",
    tags: ["伪卷影帝", "社交牛杂症晚期", "快乐至上摆烂人", "反复横跳大师"],
    detail:
      "你是当代年轻人的真实缩影，主打一个灵活摆烂、选择性内卷。想社交时能疯玩一整天，想独处时能宅到发霉；卷不动就摆烂躺平，歇够了又开始假装努力。社会学角度，你是卷摆平衡大师，能快速适配任何圈子，既不卷到崩溃，也不摆到断电。",
    punchline: "卷不动就摆，摆够了再卷，主打一个反内耗、保快乐。"
  },
  quietAce: {
    title: "理性社恐·隐形卷王大佬",
    tags: ["社恐到隐身", "细节控晚期", "隐形卷王", "沉默的实干家"],
    detail:
      "你是社恐界的理性派，也是卷王界的隐形人。不擅长社交，甚至害怕跟陌生人说话，但对生活和工作的计划细到骨子里。你理性务实、做事较真，默默努力不张扬，卷赢所有人却从不炫耀。心理学上逻辑清晰、情绪克制，偶尔会因为太较真而焦虑。",
    punchline: "别跟我说话，别关注我，我悄悄卷，然后惊艳所有人！"
  },
  wildVibe: {
    title: "自由随性·野生气氛组",
    tags: ["野生气氛组", "情绪开关式选手", "社交搭子天花板", "无拘无束野路子"],
    detail:
      "你是自由散漫的代表，社交能力拉满，能快速和陌生人打成一片。生活随性到不被规则绑架，感性又鲜活，情绪来得快去得也快。社会学角度，你是群体里的快乐源泉，走到哪热闹到哪，不喜欢被束缚，也不爱搞内耗。",
    punchline: "人生苦短，及时行乐，规则是啥？我只认自己开心！"
  },
  innerStorm: {
    title: "矛盾内耗·精神内耗天花板",
    tags: ["内耗达人", "想太多星人", "佛系纠结症", "自我拉扯大师"],
    detail:
      "你是当代内耗年轻人的天花板，主打一个自我拉扯、反复纠结。性格内向爱独处，却偷偷羡慕社交达人；对生活有清晰计划，又佛系到不想努力。你既渴望变好，又害怕付出，既想社交，又害怕尴尬，心理学上共情力强，但很容易被负面情绪困住。",
    punchline: "我既想摆烂又想变好，既想社交又想独处，内耗到疯。"
  }
};

const axisLabels = {
  E: "外向社交",
  I: "内向蓄电",
  J: "计划控场",
  P: "随性摆动",
  T: "理性清醒",
  F: "感性共情",
  S: "现实落地",
  N: "佛系抽离"
};

const desKey = "WORK2026";
const IP = [58, 50, 42, 34, 26, 18, 10, 2, 60, 52, 44, 36, 28, 20, 12, 4, 62, 54, 46, 38, 30, 22, 14, 6, 64, 56, 48, 40, 32, 24, 16, 8, 57, 49, 41, 33, 25, 17, 9, 1, 59, 51, 43, 35, 27, 19, 11, 3, 61, 53, 45, 37, 29, 21, 13, 5, 63, 55, 47, 39, 31, 23, 15, 7];
const FP = [40, 8, 48, 16, 56, 24, 64, 32, 39, 7, 47, 15, 55, 23, 63, 31, 38, 6, 46, 14, 54, 22, 62, 30, 37, 5, 45, 13, 53, 21, 61, 29, 36, 4, 44, 12, 52, 20, 60, 28, 35, 3, 43, 11, 51, 19, 59, 27, 34, 2, 42, 10, 50, 18, 58, 26, 33, 1, 41, 9, 49, 17, 57, 25];
const E_TABLE = [32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11, 12, 13, 12, 13, 14, 15, 16, 17, 16, 17, 18, 19, 20, 21, 20, 21, 22, 23, 24, 25, 24, 25, 26, 27, 28, 29, 28, 29, 30, 31, 32, 1];
const P_TABLE = [16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10, 2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11, 4, 25];
const PC1 = [57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18, 10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36, 63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22, 14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4];
const PC2 = [14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4, 26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40, 51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32];
const SHIFTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];
const SBOX = [
  [[14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 6, 12, 5, 9, 0, 7], [0, 15, 7, 4, 14, 2, 13, 1, 10, 6, 12, 11, 9, 5, 3, 8], [4, 1, 14, 8, 13, 6, 2, 11, 15, 12, 9, 7, 3, 10, 5, 0], [15, 12, 8, 2, 4, 9, 1, 7, 5, 11, 3, 14, 10, 0, 6, 13]],
  [[15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10], [3, 13, 4, 7, 15, 2, 8, 14, 12, 0, 1, 10, 6, 9, 11, 5], [0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15], [13, 8, 10, 1, 3, 15, 4, 2, 11, 6, 7, 12, 0, 5, 14, 9]],
  [[10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 11, 4, 2, 8], [13, 7, 0, 9, 3, 4, 6, 10, 2, 8, 5, 14, 12, 11, 15, 1], [13, 6, 4, 9, 8, 15, 3, 0, 11, 1, 2, 12, 5, 10, 14, 7], [1, 10, 13, 0, 6, 9, 8, 7, 4, 15, 14, 3, 11, 5, 2, 12]],
  [[7, 13, 14, 3, 0, 6, 9, 10, 1, 2, 8, 5, 11, 12, 4, 15], [13, 8, 11, 5, 6, 15, 0, 3, 4, 7, 2, 12, 1, 10, 14, 9], [10, 6, 9, 0, 12, 11, 7, 13, 15, 1, 3, 14, 5, 2, 8, 4], [3, 15, 0, 6, 10, 1, 13, 8, 9, 4, 5, 11, 12, 7, 2, 14]],
  [[2, 12, 4, 1, 7, 10, 11, 6, 8, 5, 3, 15, 13, 0, 14, 9], [14, 11, 2, 12, 4, 7, 13, 1, 5, 0, 15, 10, 3, 9, 8, 6], [4, 2, 1, 11, 10, 13, 7, 8, 15, 9, 12, 5, 6, 3, 0, 14], [11, 8, 12, 7, 1, 14, 2, 13, 6, 15, 0, 9, 10, 4, 5, 3]],
  [[12, 1, 10, 15, 9, 2, 6, 8, 0, 13, 3, 4, 14, 7, 5, 11], [10, 15, 4, 2, 7, 12, 9, 5, 6, 1, 13, 14, 0, 11, 3, 8], [9, 14, 15, 5, 2, 8, 12, 3, 7, 0, 4, 10, 1, 13, 11, 6], [4, 3, 2, 12, 9, 5, 15, 10, 11, 14, 1, 7, 6, 0, 8, 13]],
  [[4, 11, 2, 14, 15, 0, 8, 13, 3, 12, 9, 7, 5, 10, 6, 1], [13, 0, 11, 7, 4, 9, 1, 10, 14, 3, 5, 12, 2, 15, 8, 6], [1, 4, 11, 13, 12, 3, 7, 14, 10, 15, 6, 8, 0, 5, 9, 2], [6, 11, 13, 8, 1, 4, 10, 7, 9, 5, 0, 15, 14, 2, 3, 12]],
  [[13, 2, 8, 4, 6, 15, 11, 1, 10, 9, 3, 14, 5, 0, 12, 7], [1, 15, 13, 8, 10, 3, 7, 4, 12, 5, 6, 11, 0, 14, 9, 2], [7, 11, 4, 1, 9, 12, 14, 2, 0, 6, 10, 13, 15, 3, 5, 8], [2, 1, 14, 7, 4, 10, 8, 13, 15, 12, 9, 0, 3, 5, 6, 11]]
];

const scores = { E: 0, I: 0, J: 0, P: 0, T: 0, F: 0, S: 0, N: 0 };
const answers = [];
let current = 0;
let selectedOption = null;
let autoAdvanceTimer = null;

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const nextButton = document.querySelector("#next-button");
const scenario = document.querySelector("#scenario");
const questionTitle = document.querySelector("#question-title");
const answersEl = document.querySelector("#answers");
const stepLabel = document.querySelector("#step-label");
const percentLabel = document.querySelector("#percent-label");
const progressBar = document.querySelector("#progress-bar");
const answerSeal = document.querySelector("#answer-seal");
const resultType = document.querySelector("#result-type");
const resultTitle = document.querySelector("#result-title");
const resultLine = document.querySelector("#result-line");
const resultDetail = document.querySelector("#result-detail");
const resultSkill = document.querySelector("#result-skill");
const badgeRow = document.querySelector("#badge-row");
const shareButton = document.querySelector("#share-button");
const restartButton = document.querySelector("#restart-button");
const toast = document.querySelector("#toast");

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((item) => {
    item.classList.toggle("is-active", item === screen);
  });
}

function resetScores() {
  Object.keys(scores).forEach((key) => {
    scores[key] = 0;
  });
}

function recalculate() {
  resetScores();
  answers.forEach((letter) => {
    if (!letter) return;
    Object.entries(optionScores[letter]).forEach(([key, value]) => {
      scores[key] += value;
    });
  });
}

function renderQuestion() {
  const question = questions[current];
  const percent = Math.round(((current + 1) / questions.length) * 100);

  selectedOption = answers[current] || null;
  scenario.textContent = question.scenario;
  questionTitle.textContent = question.title;
  stepLabel.textContent = `第 ${current + 1} 题 / 共 ${questions.length} 题`;
  percentLabel.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  backButton.disabled = current === 0;
  backButton.style.opacity = current === 0 ? "0.4" : "1";
  nextButton.textContent = current === questions.length - 1 ? "查看结果" : "下一题";
  nextButton.disabled = !selectedOption;

  answersEl.innerHTML = "";
  question.answers.forEach(([letter, text]) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.dataset.option = letter;
    button.setAttribute("aria-pressed", String(selectedOption === letter));
    button.innerHTML = `<strong>${letter}</strong><span>${text}</span>`;
    if (selectedOption === letter) button.classList.add("is-selected");
    button.addEventListener("click", () => chooseAnswer(letter));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(letter) {
  if (autoAdvanceTimer) window.clearTimeout(autoAdvanceTimer);
  selectedOption = letter;
  answers[current] = letter;
  nextButton.disabled = false;

  answersEl.querySelectorAll(".answer-button").forEach((button) => {
    const isSelected = button.dataset.option === letter;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  autoAdvanceTimer = window.setTimeout(() => {
    goNext();
  }, 260);
}

function decideResult() {
  recalculate();

  const E = scores.E;
  const I = scores.I;
  const J = scores.J;
  const P = scores.P;
  const T = scores.T;
  const F = scores.F;
  const S = scores.S;
  const N = scores.N;
  const diffs = [Math.abs(E - I), Math.abs(J - P), Math.abs(T - F), Math.abs(S - N)];
  const balancedAxes = diffs.filter((diff) => diff <= 1.5).length;

  if (balancedAxes >= 3) return "switchPlayer";
  if (I >= E && F > T && (Math.abs(J - P) <= 2 || N >= S)) return "innerStorm";
  if (I > E && J >= P && T >= F && S >= N) return "quietAce";
  if (I > E && P >= J && T >= F && N >= S) return "chillHome";
  if (E >= I && P > J && F >= T) return "wildVibe";
  if (E >= I && J >= P && S >= N) return "socialBoss";
  return "switchPlayer";
}

function topBadges() {
  return [
    scores.E >= scores.I ? "E" : "I",
    scores.J >= scores.P ? "J" : "P",
    scores.T >= scores.F ? "T" : "F",
    scores.S >= scores.N ? "S" : "N"
  ].map((key) => axisLabels[key]);
}

function bytesToBits(bytes) {
  return bytes.flatMap((byte) =>
    Array.from({ length: 8 }, (_, index) => (byte >> (7 - index)) & 1)
  );
}

function bitsToBytes(bits) {
  const bytes = [];
  for (let offset = 0; offset < bits.length; offset += 8) {
    bytes.push(bits.slice(offset, offset + 8).reduce((value, bit) => (value << 1) | bit, 0));
  }
  return bytes;
}

function permute(bits, table) {
  return table.map((position) => bits[position - 1]);
}

function xorBits(left, right) {
  return left.map((bit, index) => bit ^ right[index]);
}

function rotateLeft(bits, count) {
  return bits.slice(count).concat(bits.slice(0, count));
}

function createSubkeys(keyText) {
  const keyBytes = Array.from(keyText).slice(0, 8).map((char) => char.charCodeAt(0));
  const keyBits = permute(bytesToBits(keyBytes), PC1);
  let left = keyBits.slice(0, 28);
  let right = keyBits.slice(28);

  return SHIFTS.map((shift) => {
    left = rotateLeft(left, shift);
    right = rotateLeft(right, shift);
    return permute(left.concat(right), PC2);
  });
}

function sboxSubstitute(bits) {
  const output = [];
  for (let index = 0; index < 8; index += 1) {
    const chunk = bits.slice(index * 6, index * 6 + 6);
    const row = (chunk[0] << 1) | chunk[5];
    const col = (chunk[1] << 3) | (chunk[2] << 2) | (chunk[3] << 1) | chunk[4];
    const value = SBOX[index][row][col];
    output.push((value >> 3) & 1, (value >> 2) & 1, (value >> 1) & 1, value & 1);
  }
  return output;
}

function feistel(right, subkey) {
  return permute(sboxSubstitute(xorBits(permute(right, E_TABLE), subkey)), P_TABLE);
}

function desEncryptBlock(blockBytes, subkeys) {
  const permuted = permute(bytesToBits(blockBytes), IP);
  let left = permuted.slice(0, 32);
  let right = permuted.slice(32);

  subkeys.forEach((subkey) => {
    const nextLeft = right;
    const nextRight = xorBits(left, feistel(right, subkey));
    left = nextLeft;
    right = nextRight;
  });

  return bitsToBytes(permute(right.concat(left), FP));
}

function base64Url(bytes) {
  const binary = String.fromCharCode(...bytes);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function desEncryptText(text) {
  const bytes = Array.from(text).map((char) => char.charCodeAt(0));
  const remainder = bytes.length % 8;
  const padding = remainder === 0 ? 8 : 8 - remainder;
  const padded = bytes.concat(Array(padding).fill(padding));
  const subkeys = createSubkeys(desKey);
  const encrypted = [];

  for (let offset = 0; offset < padded.length; offset += 8) {
    encrypted.push(...desEncryptBlock(padded.slice(offset, offset + 8), subkeys));
  }

  return base64Url(encrypted);
}

function renderResult() {
  const result = results[decideResult()];
  const answerCode = answers.join("");

  answerSeal.textContent = `WORK-ID ${desEncryptText(answerCode)}`;
  resultType.textContent = "你的职场精神工牌";
  resultTitle.textContent = result.title;
  resultLine.textContent = result.tags.join(" · ");
  resultDetail.textContent = result.detail;
  resultSkill.textContent = `“${result.punchline}”`;

  badgeRow.innerHTML = "";
  topBadges().forEach((badge) => {
    const item = document.createElement("span");
    item.className = "badge";
    item.textContent = badge;
    badgeRow.appendChild(item);
  });

  showScreen(resultScreen);
}

function goNext() {
  if (!selectedOption) return;
  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
    return;
  }
  renderResult();
}

async function copyResult() {
  const text = `我的打工人精神工牌是：${resultTitle.textContent}。${resultSkill.textContent} 来测测你的职场人格：${location.href}`;

  try {
    await navigator.clipboard.writeText(text);
    toast.textContent = "结果文案已复制，可以发给同事一起发疯了。";
  } catch {
    toast.textContent = text;
  }
}

function restart() {
  if (autoAdvanceTimer) window.clearTimeout(autoAdvanceTimer);
  current = 0;
  selectedOption = null;
  answers.length = 0;
  resetScores();
  toast.textContent = "";
  renderQuestion();
  showScreen(quizScreen);
}

startButton.addEventListener("click", restart);
nextButton.addEventListener("click", goNext);
shareButton.addEventListener("click", copyResult);
restartButton.addEventListener("click", restart);

backButton.addEventListener("click", () => {
  if (autoAdvanceTimer) window.clearTimeout(autoAdvanceTimer);
  if (current === 0) return;
  current -= 1;
  renderQuestion();
});
