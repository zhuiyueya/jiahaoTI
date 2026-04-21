const questions = [
  {
    title: "周末临时出门买东西，你通常会怎么收拾自己？",
    kicker: "有些人五分钟出门，有些人连随手出门都要先整理气场。",
    answers: [
      {
        title: "先照一下镜子，把整体状态顺一遍",
        description: "不一定复杂，但要确保自己看起来像自己想要的样子。",
        scores: { drama: 3, mystery: 3, aura: 2, restraint: 1 },
      },
      {
        title: "抓到什么穿什么，能出门就行",
        description: "功能优先，别的都是附加项。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
      {
        title: "会顺手加个配件或换双更搭的鞋",
        description: "不是为了别人，是为了状态完整。",
        scores: { drama: 2, mystery: 1, aura: 3, restraint: 0 },
      },
    ],
  },
  {
    title: "你发朋友圈或动态时，更接近哪种风格？",
    kicker: "有人把动态当备忘录，有人把动态当个人展墙。",
    answers: [
      {
        title: "更在意画面和句子的组合",
        description: "发出去之前会想一下整体氛围顺不顺。",
        scores: { drama: 2, mystery: 3, aura: 2, restraint: 0 },
      },
      {
        title: "记录发生了什么就行",
        description: "重点是内容，不是包装。",
        scores: { drama: 0, mystery: 0, aura: 1, restraint: 3 },
      },
      {
        title: "会挑最有感觉的一张图来发",
        description: "哪怕是日常，也希望它看起来更像一个片段。",
        scores: { drama: 3, mystery: 1, aura: 2, restraint: 0 },
      },
    ],
  },
  {
    title: "别人评价你“挺有自己风格的”，你会怎么理解？",
    kicker: "有的人会当夸奖，有的人会立刻开始自我审判。",
    answers: [
      {
        title: "笑笑带过，不太解释",
        description: "别人怎么理解是别人的事。",
        scores: { drama: 2, mystery: 2, aura: 2, restraint: 0 },
      },
      {
        title: "会认真说明那只是我习惯的表达方式",
        description: "你对自己呈现出来的样子是有定义的。",
        scores: { drama: 3, mystery: 1, aura: 3, restraint: 0 },
      },
      {
        title: "没想那么多，可能只是我比较省话",
        description: "你更在意舒服，不在意是否被解读。",
        scores: { drama: 1, mystery: 2, aura: 1, restraint: 2 },
      },
    ],
  },
  {
    title: "刚到一个不熟的聚会，你通常会进入哪种状态？",
    kicker: "有人先融入，有人先观察，有人先构建氛围。",
    answers: [
      {
        title: "先观察一圈，找到自己舒服的位置",
        description: "你不会急着加入，但会先把场景感受完。",
        scores: { drama: 2, mystery: 3, aura: 2, restraint: 0 },
      },
      {
        title: "看气氛，碰到合适的人就会聊",
        description: "你有自己的节奏，但不刻意保持距离。",
        scores: { drama: 1, mystery: 2, aura: 1, restraint: 1 },
      },
      {
        title: "很快就进入正常社交模式",
        description: "对你来说，场合就是场合，不需要预热。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
    ],
  },
  {
    title: "你一个人走路时，更接近哪种习惯？",
    kicker: "独处时的状态最容易暴露一个人的自我叙事方式。",
    answers: [
      {
        title: "会自动进入自己的思绪里",
        description: "环境声、脚步声和脑内画面会连在一起。",
        scores: { drama: 3, mystery: 2, aura: 2, restraint: 0 },
      },
      {
        title: "就走路，顺便想今天还有什么没做",
        description: "你和场景之间是实用关系。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
      {
        title: "经常会配一首适合当下状态的歌",
        description: "你对环境的情绪氛围比较敏感。",
        scores: { drama: 2, mystery: 2, aura: 3, restraint: 0 },
      },
    ],
  },
  {
    title: "朋友给你拍照时，你最在意什么？",
    kicker: "有人追求清楚，有人追求感觉，有人追求像没在拍。",
    answers: [
      {
        title: "整体感觉和氛围对不对",
        description: "清不清楚不是重点，重点是那一瞬间有没有味道。",
        scores: { drama: 2, mystery: 3, aura: 2, restraint: 0 },
      },
      {
        title: "人看着顺眼就行",
        description: "你有一定审美要求，但不会想太多剧情。",
        scores: { drama: 1, mystery: 0, aura: 2, restraint: 1 },
      },
      {
        title: "清楚自然就可以",
        description: "拍照对你来说主要是记录，不是表达。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
    ],
  },
  {
    title: "和不熟的人聊天时，你更像哪种人？",
    kicker: "说话方式决定了别人觉得你是好接近还是有距离。",
    answers: [
      {
        title: "会先留一点观察空间，再慢慢进入话题",
        description: "不是防备，只是你不喜欢一上来就太满。",
        scores: { drama: 3, mystery: 2, aura: 2, restraint: 0 },
      },
      {
        title: "正常聊，怎么自然怎么来",
        description: "你不太会给互动额外设计语气和节奏。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
      {
        title: "通常别人先来找你，你再接上",
        description: "你不排斥社交，但也不主动铺场。",
        scores: { drama: 1, mystery: 3, aura: 1, restraint: 1 },
      },
    ],
  },
  {
    title: "你最离不开的一类随身物品，更像是哪一种用途？",
    kicker: "有的人带东西是为了方便，有的人带东西会顺便塑造状态。",
    answers: [
      {
        title: "让我和外界之间多一层缓冲",
        description: "它会让你更容易进入自己的节奏。",
        scores: { drama: 1, mystery: 3, aura: 2, restraint: 0 },
      },
      {
        title: "纯工具，实用就够",
        description: "东西是用来解决问题的，不承担额外含义。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
      {
        title: "既方便，又能让整体更完整",
        description: "你会自然地把它纳入自己的外在表达。",
        scores: { drama: 3, mystery: 2, aura: 3, restraint: 0 },
      },
    ],
  },
  {
    title: "你最常被人误会的点是什么？",
    kicker: "别人怎么误读你，往往比你自己怎么想更有意思。",
    answers: [
      {
        title: "看起来有点难接近",
        description: "其实你只是在进入状态前比较安静。",
        scores: { drama: 1, mystery: 3, aura: 2, restraint: 1 },
      },
      {
        title: "好像对很多细节都挺有要求",
        description: "别人会觉得你是在刻意经营一些东西。",
        scores: { drama: 3, mystery: 1, aura: 3, restraint: 0 },
      },
      {
        title: "基本没什么误解，熟不熟都差不多",
        description: "你的表达和本人比较一致。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
    ],
  },
  {
    title: "在群聊里，你一般是哪种存在感？",
    kicker: "线上比线下更容易暴露一个人的表达习惯。",
    answers: [
      {
        title: "偶尔出现，说一句有效的就走",
        description: "你不喜欢持续输出，但会留下记忆点。",
        scores: { drama: 2, mystery: 3, aura: 1, restraint: 0 },
      },
      {
        title: "正常参与，表情包和废话都不少",
        description: "你在群里没有额外的人设负担。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
      {
        title: "发言不多，但每次都挺像一个完整态度",
        description: "你会自然地保留一点留白。",
        scores: { drama: 3, mystery: 2, aura: 2, restraint: 0 },
      },
    ],
  },
  {
    title: "如果只能保留一种穿搭习惯，你会选哪种？",
    kicker: "习惯比单品更能说明你在乎什么。",
    answers: [
      {
        title: "保留一点遮挡感或层次感",
        description: "你会在意整体轮廓和人的边界感。",
        scores: { drama: 2, mystery: 3, aura: 2, restraint: 0 },
      },
      {
        title: "保留能体现细节质感的小配件",
        description: "你对完整度和风格细节比较敏感。",
        scores: { drama: 3, mystery: 1, aura: 3, restraint: 0 },
      },
      {
        title: "保留舒服和方便就行",
        description: "你的穿搭逻辑首先服务自己。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
    ],
  },
  {
    title: "如果让熟人用一句话概括你，他们更可能怎么说？",
    kicker: "最后一题，看别人眼里的你是风格稳定，还是天然无害。",
    answers: [
      {
        title: "这人挺有画面感的",
        description: "你给人的印象通常不只是一个功能性标签。",
        scores: { drama: 3, mystery: 2, aura: 3, restraint: 0 },
      },
      {
        title: "看着有点距离，熟了其实还好",
        description: "你的第一印象和真实相处之间有落差。",
        scores: { drama: 1, mystery: 2, aura: 1, restraint: 1 },
      },
      {
        title: "挺自然的，没什么负担",
        description: "你很少让人觉得你在额外传递什么。",
        scores: { drama: 0, mystery: 0, aura: 0, restraint: 3 },
      },
    ],
  },
];

const archetypes = [
  {
    id: "nightwalker",
    name: "夜行黑框嘉豪",
    badge: "S级嘉豪",
    summary: "你已经把“有点装”发展成了稳定风格，而且自己大概率也知道。",
    quote: "你不是路过，你是在给整条路加氛围滤镜。",
    traits: [
      "出现时自带冷色调背景音乐",
      "会把沉默经营成一种高级表达",
      "很擅长让普通场景看起来像 MV 片段",
    ],
    shareTemplate:
      "测出来我是「夜行黑框嘉豪」：装感和氛围感都很稳定，路过自动触发旁人的脑补运镜。",
    match: ({ drama, mystery, aura }) => drama >= 24 && mystery >= 21 && aura >= 18,
  },
  {
    id: "walker",
    name: "Alan Walker 预备役嘉豪",
    badge: "重度嘉豪",
    summary: "你和“全黑穿搭 + 神秘感”这一套绑定得很深，已经进入梗的标准画像。",
    quote: "你可能没开口，但别人已经帮你把帽子压低了半寸。",
    traits: [
      "耳机、帽子、黑色单品会形成完整体系",
      "有明显的神秘感经营意识",
      "容易被同学或同事定义成装酷型选手",
    ],
    shareTemplate:
      "测出来我是「Alan Walker 预备役嘉豪」：神秘感和装备感都拉满，看起来像随时要出现在校园慢镜头里。",
    match: ({ mystery, aura, restraint }) => mystery >= 20 && aura >= 16 && restraint <= 10,
  },
  {
    id: "director",
    name: "自导自演型嘉豪",
    badge: "剧情型",
    summary: "你最强的不是冷，而是太会给自己安排戏剧性时刻。",
    quote: "生活对你来说不只是生活，还是待剪辑素材。",
    traits: [
      "会主动设计自己的出场方式",
      "朋友圈、照片和现场表现保持统一风格",
      "很容易被评价为‘有点刻意，但确实有画面’",
    ],
    shareTemplate:
      "测出来我是「自导自演型嘉豪」：核心不是高冷，是我总能把普通生活演出片段感。",
    match: ({ drama, aura }) => drama >= 21 && aura >= 18,
  },
  {
    id: "mist",
    name: "雾面低语嘉豪",
    badge: "轻冷型",
    summary: "你看起来像有故事，但本质更多是安静和慢热，嘉豪感偏轻。",
    quote: "你未必想装，只是你安静的时候很容易被误读成很会装。",
    traits: [
      "不爱解释，导致别人容易多想",
      "带一点距离感，但攻击性不强",
      "熟了之后反差会比较大",
    ],
    shareTemplate:
      "测出来我是「雾面低语嘉豪」：外表像冷调人设，实际上更像慢热型误伤选手。",
    match: ({ mystery, restraint }) => mystery >= 14 && restraint >= 8,
  },
  {
    id: "half",
    name: "半步嘉豪",
    badge: "过渡型",
    summary: "你偶尔会被说有点装，但整体还没形成完整的人设系统。",
    quote: "你不是纯嘉豪，你只是偶尔想让自己看起来更像电影一点。",
    traits: [
      "部分场景有嘉豪感，部分场景非常正常",
      "更多是审美和状态问题，不是持续表演",
      "如果继续精修朋友圈，随时可能进化",
    ],
    shareTemplate:
      "测出来我是「半步嘉豪」：有一点点装感和氛围感，但离完全体还差一件黑外套。",
    match: ({ drama, mystery, aura }) => drama >= 10 || mystery >= 10 || aura >= 10,
  },
  {
    id: "civilian",
    name: "现实派路人",
    badge: "无害型",
    summary: "你大概率不会被叫嘉豪。别人看到你，想到的是‘正常人来了’。",
    quote: "你的优势很明确：你不需要给自己加任何特效。",
    traits: [
      "做事和表达都偏直接",
      "很少主动营造神秘氛围",
      "稳定、自然、不容易被做成梗图",
    ],
    shareTemplate:
      "测出来我是「现实派路人」：嘉豪浓度不高，整体还是正常做人路线。",
    match: () => true,
  },
];

const state = {
  currentIndex: 0,
  totals: { drama: 0, mystery: 0, aura: 0, restraint: 0 },
};

const screens = {
  intro: document.querySelector('[data-screen="intro"]'),
  quiz: document.querySelector('[data-screen="quiz"]'),
  result: document.querySelector('[data-screen="result"]'),
};

const elements = {
  startButton: document.querySelector("#start-button"),
  restartButton: document.querySelector("#restart-button"),
  copyButton: document.querySelector("#copy-button"),
  title: document.querySelector("#question-title"),
  kicker: document.querySelector("#question-kicker"),
  progressText: document.querySelector("#progress-text"),
  progressFill: document.querySelector("#progress-fill"),
  answerList: document.querySelector("#answer-list"),
  resultName: document.querySelector("#result-name"),
  resultSummary: document.querySelector("#result-summary"),
  resultBadge: document.querySelector("#result-badge"),
  resultQuote: document.querySelector("#result-quote"),
  resultTraits: document.querySelector("#result-traits"),
  scoreBars: document.querySelector("#score-bars"),
  shareCopy: document.querySelector("#share-copy"),
};

const scoreMeta = {
  drama: "装感",
  mystery: "神秘感",
  aura: "氛围感",
  restraint: "克制值",
};

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, node]) => {
    node.classList.toggle("hidden", name !== screenName);
  });
}

function resetState() {
  state.currentIndex = 0;
  state.totals = { drama: 0, mystery: 0, aura: 0, restraint: 0 };
}

function renderQuestion() {
  const question = questions[state.currentIndex];
  const progress = ((state.currentIndex + 1) / questions.length) * 100;

  elements.title.textContent = question.title;
  elements.kicker.textContent = question.kicker;
  elements.progressText.textContent = `${state.currentIndex + 1} / ${questions.length}`;
  elements.progressFill.style.width = `${progress}%`;

  elements.answerList.innerHTML = "";
  question.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.innerHTML = `<strong>${answer.title}</strong><span>${answer.description}</span>`;
    button.addEventListener("click", () => handleAnswer(answer.scores));
    elements.answerList.appendChild(button);
  });
}

function handleAnswer(scores) {
  Object.entries(scores).forEach(([key, value]) => {
    state.totals[key] += value;
  });

  state.currentIndex += 1;

  if (state.currentIndex >= questions.length) {
    renderResult();
    showScreen("result");
    return;
  }

  renderQuestion();
}

function findArchetype() {
  return archetypes.find((item) => item.match(state.totals));
}

function renderScoreBars() {
  const maxScore = questions.length * 3;
  elements.scoreBars.innerHTML = "";

  Object.entries(scoreMeta).forEach(([key, label]) => {
    const value = state.totals[key];
    const row = document.createElement("div");
    row.className = "score-row";
    row.innerHTML = `
      <header>
        <span>${label}</span>
        <strong>${value}/${maxScore}</strong>
      </header>
      <div class="score-track">
        <span style="width: ${(value / maxScore) * 100}%"></span>
      </div>
    `;
    elements.scoreBars.appendChild(row);
  });
}

function renderResult() {
  const result = findArchetype();
  const shareUrl = window.location.href;
  const shareText = `${result.shareTemplate} 你也快来测吧: ${shareUrl}`;

  elements.resultName.textContent = result.name;
  elements.resultSummary.textContent = result.summary;
  elements.resultBadge.textContent = result.badge;
  elements.resultQuote.textContent = result.quote;
  elements.shareCopy.textContent = shareText;

  elements.resultTraits.innerHTML = result.traits.map((trait) => `<li>${trait}</li>`).join("");
  renderScoreBars();
}

async function copyShareText() {
  try {
    await navigator.clipboard.writeText(elements.shareCopy.textContent);
    elements.copyButton.textContent = "已复制";
    window.setTimeout(() => {
      elements.copyButton.textContent = "复制结果文案";
    }, 1600);
  } catch {
    elements.copyButton.textContent = "复制失败";
    window.setTimeout(() => {
      elements.copyButton.textContent = "复制结果文案";
    }, 1600);
  }
}

elements.startButton.addEventListener("click", () => {
  resetState();
  renderQuestion();
  showScreen("quiz");
});

elements.restartButton.addEventListener("click", () => {
  resetState();
  renderQuestion();
  showScreen("quiz");
});

elements.copyButton.addEventListener("click", copyShareText);
