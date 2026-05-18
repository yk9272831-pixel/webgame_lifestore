const questions = [
  {
    scenario: "开店前 10 分钟",
    title: "你发现门口已经有人排队，你第一反应是？",
    answers: [
      {
        title: "立刻开门招呼大家",
        text: "先把气氛热起来，边做边调整。",
        scores: { E: 2, P: 1 }
      },
      {
        title: "再检查一遍准备清单",
        text: "灯、价签、库存、零钱，确认好了再开。",
        scores: { I: 1, J: 2 }
      }
    ]
  },
  {
    scenario: "新品上架",
    title: "你会怎么给新商品取名字？",
    answers: [
      {
        title: "取一个有画面感的名字",
        text: "比如“雨后第一口汽水”。",
        scores: { N: 2, F: 1 }
      },
      {
        title: "直接写清楚它的优点",
        text: "比如“低糖、冰爽、柚子味”。",
        scores: { S: 2, T: 1 }
      }
    ]
  },
  {
    scenario: "朋友来探店",
    title: "朋友说今天状态很差，你会？",
    answers: [
      {
        title: "先给一个不用解释的拥抱位",
        text: "让对方慢慢坐下，不急着解决。",
        scores: { F: 2, I: 1 }
      },
      {
        title: "帮对方把问题拆成三步",
        text: "先止损，再补救，最后吃点好的。",
        scores: { T: 2, J: 1 }
      }
    ]
  },
  {
    scenario: "突然爆单",
    title: "订单一下子变多，你最像哪种人？",
    answers: [
      {
        title: "现场调度王",
        text: "喊人、分工、改动线，手上不停嘴也不停。",
        scores: { E: 2, S: 1 }
      },
      {
        title: "安静处理器",
        text: "把任务按顺序排好，一个一个稳定完成。",
        scores: { I: 2, J: 1 }
      }
    ]
  },
  {
    scenario: "菜单设计",
    title: "你最想把菜单做成什么样？",
    answers: [
      {
        title: "像地图一样可以探索",
        text: "每个分类都藏一点小巧思。",
        scores: { N: 2, P: 1 }
      },
      {
        title: "像工具表一样好查",
        text: "价格、口味、推荐人群一眼看懂。",
        scores: { S: 2, T: 1 }
      }
    ]
  },
  {
    scenario: "临时空出半天",
    title: "你会怎么安排这半天？",
    answers: [
      {
        title: "跟着心情走",
        text: "可能补觉，可能逛街，也可能突然大扫除。",
        scores: { P: 2, N: 1 }
      },
      {
        title: "做一个刚刚好的计划",
        text: "休息、办事、娱乐都分一点时间。",
        scores: { J: 2, S: 1 }
      }
    ]
  },
  {
    scenario: "客人投诉",
    title: "有人说体验不如预期，你会？",
    answers: [
      {
        title: "先照顾对方的感受",
        text: "让对方知道自己被认真听见了。",
        scores: { F: 2, E: 1 }
      },
      {
        title: "先定位问题来源",
        text: "是流程、产品、沟通，还是期待落差。",
        scores: { T: 2, I: 1 }
      }
    ]
  },
  {
    scenario: "关店以后",
    title: "你最有满足感的瞬间是？",
    answers: [
      {
        title: "今天大家都聊得很开心",
        text: "这家店像一个小小集合点。",
        scores: { E: 2, F: 1 }
      },
      {
        title: "账目和库存完美对齐",
        text: "世界终于安静地卡进了格子里。",
        scores: { I: 1, J: 2 }
      }
    ]
  },
  {
    scenario: "下一季主题",
    title: "你会先想到什么？",
    answers: [
      {
        title: "一个能让人记住的概念",
        text: "主题、颜色、故事感先出来。",
        scores: { N: 2, F: 1 }
      },
      {
        title: "一个能跑通的方案",
        text: "成本、周期、供应和陈列先算清。",
        scores: { S: 1, T: 2 }
      }
    ]
  },
  {
    scenario: "打烊前最后一单",
    title: "有人踩点进门，你会？",
    answers: [
      {
        title: "笑着说还来得及",
        text: "多留五分钟也没关系，今天收尾要漂亮。",
        scores: { F: 1, P: 2 }
      },
      {
        title: "说明还能提供的范围",
        text: "能做的做好，不能做的提前讲清。",
        scores: { T: 1, J: 2 }
      }
    ]
  }
];

const resultMap = {
  ENFJ: ["烟火策展店主", "你很会把普通日子布置成值得靠近的场景。", "你经营的是气氛、关系和一点点仪式感。别人被你吸引，常常不是因为你做了多大的事，而是你让他们觉得此刻有被认真欢迎。", "把混乱的人心重新排成一个舒服的队形。"],
  ENFP: ["灵感快闪店主", "你像一间随时可能换主题的小店，永远有新点子。", "你适合制造惊喜和话题，也擅长让沉闷的计划重新有生命力。你的节奏不总是整齐，但很难无聊。", "把一句随口的话变成一个能开张的创意。"],
  ENTJ: ["城市旗舰店主", "你天然会把资源、目标和人组织起来。", "你开店不是只想热闹，而是想把它做成一个能持续扩张的系统。你看问题快，做决定也快，适合带大家冲过复杂局面。", "在一团线里找到最该拉动的那一根。"],
  ENTP: ["脑洞实验店主", "你最爱问：如果反过来做会怎样？", "你对新鲜玩法特别敏感，适合做测试、改版、破局。你的小店可能每天都不太一样，但总会有人想来看看今天又发生了什么。", "把规则拆开，再拼成更好玩的机器。"],
  ESFJ: ["邻里暖灯店主", "你是那种会记住客人口味的人。", "你擅长照顾现场，也擅长让关系变得顺滑。你的小店有稳定的人情味，许多人会因为安心而一次次回来。", "发现谁需要一杯热的，谁需要一句轻的。"],
  ESFP: ["快乐补给店主", "你让店里永远像刚好有好事发生。", "你很懂当下的气氛，擅长把大家从紧绷里拉出来。你的能量有感染力，适合做体验、活动和任何需要快乐落地的场景。", "把普通五分钟变成值得拍照的五分钟。"],
  ESTJ: ["高效掌柜店主", "你的店一开门，事情就会自己排队。", "你重视秩序、结果和可执行的规则。别人还在讨论感觉时，你已经知道下一步该谁做、什么时候交、怎么验收。", "把拖延变成清单，把清单变成完成。"],
  ESTP: ["现场救火店主", "你越到关键时刻越醒。", "你适合处理突发状况和现实压力，能快速判断什么有用。你的小店不怕临时变化，因为你总能找到能马上起效的办法。", "在三秒内抓住最现实的突破口。"],
  INFJ: ["深夜灯塔店主", "你的店安静，但会让人想坐久一点。", "你看人很细，也容易看到事情背后的意义。你不一定高调招呼所有人，但常常能给真正需要的人一盏灯。", "把复杂感受翻译成温柔又准确的话。"],
  INFP: ["月光杂货店主", "你收藏情绪、故事和很小的闪光。", "你的小店有一种柔软的私人气质，适合容纳不那么标准的心情。你不急着定义别人，也不喜欢把自己活得太硬。", "让边角料一样的日子也有被珍惜的理由。"],
  INTJ: ["蓝图工作室店主", "你开店前，脑内已经有三版未来地图。", "你擅长长期设计和结构优化，喜欢把事情做得越来越清晰。你的小店可能外表克制，但内部逻辑很强。", "提前看见系统会在哪里堵住。"],
  INTP: ["问题研究所店主", "你的店里最常出现的一句话是：这不合理。", "你享受分析、拆解和重新理解。比起热闹，你更在意一个问题到底怎么运转。你的思考常常慢热，但很有穿透力。", "把大家习以为常的东西问到露出原理。"],
  ISFJ: ["安心便当店主", "你把可靠做成了一种温柔。", "你擅长照顾细节，也愿意把事情做稳。你的存在不一定夸张，却能让人觉得生活没有那么难。", "记得别人没说出口的小偏好。"],
  ISFP: ["手作花房店主", "你相信好东西不用喊很大声。", "你对美感、触感和当下体验很敏锐。你的小店适合慢慢逛，很多细节要靠靠近才看见。", "把自己的感受做成别人也能摸到的形状。"],
  ISTJ: ["老派账本店主", "你是稳定营业本身。", "你重视事实、承诺和完成度，适合守住流程和标准。别人可能临时起意，你会把真正要落地的部分稳稳接住。", "让每个细节都有据可查。"],
  ISTP: ["万能修理店主", "你不多说，但工具一拿就很靠谱。", "你适合用最短路径解决现实问题。你的小店不靠口号取胜，而是靠手感、判断和关键时刻的利落。", "看到问题的结构，然后直接下手。"]
};

const axisLabels = {
  E: "外放招呼",
  I: "内在蓄电",
  N: "灵感导向",
  S: "现实手感",
  F: "情绪雷达",
  T: "逻辑拆解",
  J: "秩序控场",
  P: "即兴生长"
};

const scores = { E: 0, I: 0, N: 0, S: 0, F: 0, T: 0, J: 0, P: 0 };
const answers = [];
let current = 0;

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-button");
const backButton = document.querySelector("#back-button");
const scenario = document.querySelector("#scenario");
const questionTitle = document.querySelector("#question-title");
const answersEl = document.querySelector("#answers");
const stepLabel = document.querySelector("#step-label");
const percentLabel = document.querySelector("#percent-label");
const progressBar = document.querySelector("#progress-bar");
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

function applyScores(answer) {
  Object.entries(answer.scores).forEach(([key, value]) => {
    scores[key] += value;
  });
}

function recalculate() {
  resetScores();
  answers.forEach((answerIndex, questionIndex) => {
    applyScores(questions[questionIndex].answers[answerIndex]);
  });
}

function renderQuestion() {
  const question = questions[current];
  const percent = Math.round(((current + 1) / questions.length) * 100);

  scenario.textContent = question.scenario;
  questionTitle.textContent = question.title;
  stepLabel.textContent = `第 ${current + 1} 题`;
  percentLabel.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  backButton.disabled = current === 0;
  backButton.style.opacity = current === 0 ? "0.4" : "1";

  answersEl.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<strong>${answer.title}</strong><span>${answer.text}</span>`;
    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(index) {
  answers[current] = index;
  recalculate();

  if (current < questions.length - 1) {
    current += 1;
    renderQuestion();
    return;
  }

  renderResult();
}

function buildType() {
  return [
    scores.E >= scores.I ? "E" : "I",
    scores.N >= scores.S ? "N" : "S",
    scores.F >= scores.T ? "F" : "T",
    scores.J >= scores.P ? "J" : "P"
  ].join("");
}

function renderResult() {
  const type = buildType();
  const result = resultMap[type];
  const badges = type.split("").map((letter) => axisLabels[letter]);

  resultType.textContent = `${type} 型小店`;
  resultTitle.textContent = result[0];
  resultLine.textContent = result[1];
  resultDetail.textContent = result[2];
  resultSkill.textContent = result[3];

  badgeRow.innerHTML = "";
  badges.forEach((badge) => {
    const item = document.createElement("span");
    item.className = "badge";
    item.textContent = badge;
    badgeRow.appendChild(item);
  });

  showScreen(resultScreen);
}

async function copyResult() {
  const type = resultType.textContent;
  const name = resultTitle.textContent;
  const text = `我的人生小店人格是：${type}，${name}。2 分钟测测你会开什么店：${location.href}`;

  try {
    await navigator.clipboard.writeText(text);
    toast.textContent = "结果文案已复制，可以发给朋友了。";
  } catch {
    toast.textContent = text;
  }
}

startButton.addEventListener("click", () => {
  current = 0;
  answers.length = 0;
  resetScores();
  renderQuestion();
  showScreen(quizScreen);
});

backButton.addEventListener("click", () => {
  if (current === 0) return;
  current -= 1;
  renderQuestion();
});

shareButton.addEventListener("click", copyResult);

restartButton.addEventListener("click", () => {
  current = 0;
  answers.length = 0;
  resetScores();
  toast.textContent = "";
  renderQuestion();
  showScreen(quizScreen);
});
