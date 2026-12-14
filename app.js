(() => {
  "use strict";

  const STORAGE_KEY = "zhiyu-notes-v1";
  const PREFS_KEY = "zhiyu-prefs-v1";
  const SEED_VERSION_KEY = "zhiyu-seed-version-v1";
  const SEED_VERSION = "2026-12-14-16s-lesson-v1";
  const MINUTE = 60 * 1000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;
  const MAX_STORAGE = 5 * 1024 * 1024;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const quotes = [
    "把零散的想法交给时间，把清晰的判断留给自己。",
    "记录不是为了囤积，而是为了让下一次思考从这里出发。",
    "灵感来的时候像风，落笔之后才有形状。",
    "与其记住一切，不如知道去哪里找回它。",
    "真正有用的笔记，会在你需要的时候再次出现。"
  ];

  const stopWords = new Set([
    "一个", "一种", "一些", "这个", "那个", "这些", "那些", "我们", "你们", "他们",
    "自己", "可以", "可能", "进行", "没有", "就是", "如果", "因为", "所以", "但是",
    "然后", "已经", "还是", "以及", "对于", "通过", "需要", "应该", "成为", "不是",
    "什么", "如何", "这样", "那样", "时候", "东西", "事情", "非常", "比较", "其中",
    "以及", "或者", "而且", "能够", "更加", "一直", "开始", "使用", "内容", "方式",
    "the", "and", "that", "this", "with", "from", "have", "will", "your", "into",
    "for", "are", "but", "not", "you", "can", "all", "our", "about", "more"
  ]);

  function createLegacyPreviewNotes() {
    const now = Date.now();
    return [
      {
        id: "note-ai-second-brain",
        title: "把 AI 变成你的第二大脑",
        content: `## 为什么需要第二大脑？

我们的注意力正在被无数碎片切分。真正稀缺的不是信息，而是**把信息重新组织成判断的能力**。

传统笔记像一座仓库，写下之后便很少回访。更好的方式是建立一个会生长、会连接、会在关键时刻主动浮现的知识系统。

## 三个核心原则

1. **先捕捉，再整理**：不要让分类阻碍灵感的流动。
2. **用自己的语言重写**：只有经过理解的信息，才真正属于你。
3. **建立连接而非堆叠**：一篇新笔记至少要和一个旧想法发生关系。

> 笔记的价值不在数量，而在它在未来某个决策里被重新调用的概率。

## 我的 AI 工作流

- [x] 随手记录原始想法
- [ ] 每天晚上用 AI 提炼关键词
- [ ] 每周把相关笔记串成一张知识地图
- [ ] 月底回看一次，把洞见变成行动

下一步需要设计一套轻量的每周复盘模板，让整理不会变成新的负担。`,
        tags: ["人工智能", "方法论"],
        createdAt: now - 2 * DAY,
        updatedAt: now - 22 * MINUTE,
        favorite: true,
        trashed: false
      },
      {
        id: "note-breathing-reading",
        title: "产品灵感：会呼吸的阅读空间",
        content: `## 核心感觉

希望阅读应用不是一块永不疲倦的屏幕，而是一个有节奏的空间：内容出现、停留、退后，像呼吸一样自然。

### 交互线索

- 打开文章时，周边导航逐渐退去
- 高亮一句话后，出现克制的批注入口
- 离开文章前，用一句话留住此刻的理解
- [ ] 做一轮纸质原型测试
- [ ] 观察用户如何处理「读不完」

## 一句判断

好的界面不是替用户做更多，而是让用户更容易进入专注状态。

可以关联到「注意力预算」这个概念：每一次界面打扰，都在消耗有限的认知资源。`,
        tags: ["产品设计", "灵感"],
        createdAt: now - 5 * DAY,
        updatedAt: now - 3 * HOUR,
        favorite: true,
        trashed: false
      },
      {
        id: "note-weekly-review",
        title: "本周复盘 · 从输入到输出",
        content: `## 本周高光

完成了知识库的第一轮信息架构，把原本散落在三个应用里的笔记合并到一个入口。真正有帮助的不是更多工具，而是减少了切换成本。

## 发现的问题

输入远远多于输出。收藏和阅读会产生「已经学会」的错觉，只有写作、讨论和行动才能检验理解。

## 下周行动

- [ ] 每天只保留一个核心问题
- [ ] 选择三篇旧笔记重新改写
- [ ] 周五输出一份 800 字的产品观察

需要为深度工作留出连续两小时的空白时间，并把手机放到另一个房间。

**复盘不是评价过去，而是为下一次选择创造更好的默认值。**`,
        tags: ["复盘", "行动"],
        createdAt: now - 3 * DAY,
        updatedAt: now - DAY - 2 * HOUR,
        favorite: false,
        trashed: false
      },
      {
        id: "note-deep-work",
        title: "注意力预算：深度工作的隐藏成本",
        content: `## 注意力像一笔预算

每一次切换任务，都要支付一笔看不见的恢复成本。消息提醒、临时会议和开放式沟通，会持续侵占本应完整的思考时间。

### 可实践的改变

| 时间 | 策略 | 目的 |
| --- | --- | --- |
| 上午 | 关闭即时通讯 | 保护高级认知任务 |
| 下午 | 集中处理沟通 | 降低切换频率 |
| 睡前 | 不做信息输入 | 留出想法沉淀 |

> 输入越多并不等于思考越深。留白是思考发生的地方。

记得在日历里为「无会议时段」建立重复日程，并告诉团队这段时间的使用规则。`,
        tags: ["效率", "阅读"],
        createdAt: now - 8 * DAY,
        updatedAt: now - 2 * DAY,
        favorite: false,
        trashed: false
      },
      {
        id: "note-prototype",
        title: "原型评审问题清单",
        content: `## 在评审开始前

先确认这次原型要验证的假设，而不是急着讨论颜色和圆角。

### 值得问的问题

1. 用户在哪一步停下来？为什么？
2. 哪个信息被误解了？
3. 如果没有提示，用户会怎么做？
4. 这个设计移除后，体验会变差吗？

- [ ] 邀请 3 位真实用户
- [ ] 准备开放式任务
- [ ] 评审后 24 小时内整理结论

下一步需要把访谈记录转成可追踪的问题，而不是只留下几句感受。`,
        tags: ["产品设计", "复盘"],
        createdAt: now - 12 * DAY,
        updatedAt: now - 4 * DAY,
        favorite: false,
        trashed: false
      },
      {
        id: "note-ideas",
        title: "待整理：关于微小习惯的灵感",
        content: `习惯不是靠意志力反复说服自己，而是通过环境设计，让正确的行动更容易发生。

- [ ] 读《掌控习惯》第二章
- [ ] 给晨间写作设计一个固定触发点
- [ ] 记录连续七天的实际执行率

也许可以做一个很小的实验：只要求自己每天打开文档写一句话。目标足够小，阻力才会低到可以跨过去。`,
        tags: ["灵感", "行动"],
        createdAt: now - 16 * DAY,
        updatedAt: now - 6 * DAY,
        favorite: false,
        trashed: false
      }
    ];
  }

  function createSeedNotes() {
    const now = Date.now();
    return [
      {
        id: "note-16s-course-overview",
        title: "16S rRNA 扩增子分析：从文献到可复现工作流",
        content: `## 本节课要解决的问题

16S rRNA 基因扩增子分析不能只停留在“把 ASV 表跑出几张图”。完整工作流应从实验与测序背景开始，经过质量控制、组成变化分析、统计检验、可视化，最后形成有证据边界的研究结论。

## 推荐的资料栈

- Fierer 2025 污染与低生物量样本指南：用于判断阴性对照、空白污染和候选污染 ASV。
- STREAMS / STORMS：用于规范微生物组研究设计、分析过程和结果报告。
- 动物科学 16S 最佳实践：用于理解宿主相关样本的前处理与解释边界。
- Nearing 等差异丰度比较研究：提醒不同归一化和检验方法可能给出不同结果，差异丰度结论需要方法与敏感性分析支持。
- microeco Nature Protocols 与官方教程：用于落实 R 中的群落组成、多样性、差异分析、网络和环境关联等工作流。

官方代码与教程：

- [microeco](https://github.com/ChiLiuBio/microeco)
- [microeco tutorial](https://github.com/ChiLiuBio/microeco_tutorial)
- [在线教程](https://chiliubio.github.io/microeco_tutorial/)

## 建议的分析顺序

1. **固定分析对象与元数据**：确认样本分组、批次、宿主、环境变量、测序区域和生物学重复。
2. **读取与核对数据**：检查 ASV/OTU 表、分类表、代表序列、样本元数据和样本名的一致性。
3. **预处理与质量控制**：记录合并、去噪、去嵌合、去宿主和过滤规则；保留每一步的样本量与 ASV 数。
4. **数据探索**：观察测序深度、稀疏曲线、组成、Alpha 多样性和 Beta 多样性，不先根据显著性挑选结果。
5. **统计检验**：按研究设计选择模型，并同时报告效应量、不确定性、样本量和多重比较方法。
6. **差异丰度与关联分析**：先写明归一化、零值处理和检验方法；对关键结果做敏感性分析，避免把相关关系解释为因果。
7. **可复现输出**：保存脚本、参数、软件版本、运行日志、表格、图件和最终结论。

## 结论边界

- 16S 扩增子通常提供相对丰度信息，不能直接等同于绝对生物量。
- 不同分类数据库和分类置信度会影响物种注释。
- 差异丰度结果取决于归一化和统计模型，不能只报告 P 值。
- 网络共现关系不是直接的生态相互作用。
- 单次实验、少量样本或存在强批次效应时，应限制结论范围。`,
        tags: ["16S rRNA", "微生态", "分析流程", "文献阅读"],
        createdAt: now - 3 * DAY,
        updatedAt: now - 18 * MINUTE,
        favorite: true,
        trashed: false
      },
      {
        id: "note-microeco-project-workflow",
        title: "microeco 分析项目：Skill、输入与输出契约",
        content: `## 项目目标

在现有 16S ASV 项目中调用 microeco 分析能力，完成数据预处理、探索分析、统计分析和可视化，并给出有证据支持的研究结论。

## 已形成的 Skill

完整技能目录：

**C:\\Users\\admin\\.codex\\skills\\microeco-amplicon-analysis**

技能不是单纯给出一段示例代码，而是把官方文档、工作流、结论规范、可执行 R 脚本和输出要求放在同一个目录中，运行时可直接访问。

## 输出契约

一次完整分析至少应留下：

- analysis_report.md：方法、结果、图表解释和限制。
- conclusions.md：逐条列出结论、证据、不确定性及适用范围。
- tables/：质控、Alpha/Beta 多样性、差异丰度、环境关联等结果表。
- figures/：实际生成的组成图、排序图、差异丰度和关联图。
- run_log.txt 与环境信息：记录命令、参数、软件版本和运行状态。
- references/source 文件或官方文档副本：说明方法依据和版本。

## 可复现原则

1. 原始数据只读，清洗结果另存。
2. 每个关键图都能追溯到对应表格、模型和参数。
3. 统一保存随机种子、软件版本和依赖信息。
4. 分析结论只引用实际运行得到的证据。
5. 方法、图和结论不一致时，先修复证据链，不直接润色文字。

## 我对工作流的新理解

“让 AI 分析数据”不等于把数据交给模型后接受一段自然语言结论。真正可用的项目需要有明确的输入、可执行的代码、可检查的中间产物、可复现的日志，以及能回到证据的最终报告。`,
        tags: ["microeco", "16S rRNA", "Codex Skill", "可复现分析"],
        createdAt: now - 2 * DAY,
        updatedAt: now - 12 * MINUTE,
        favorite: true,
        trashed: false
      },
      {
        id: "note-html-report-project-audit",
        title: "HTML 报告与独立项目审核：如何检查证据链",
        content: `## 离线 HTML 报告

分析结果被渲染成一个可离线浏览的 HTML 报告，包含三个主要页面：

1. **分析报告**：方法、结果和图表。
2. **结论与证据**：每条结论对应的统计结果和证据来源。
3. **复现核对**：运行命令、参数、版本、日志和文件清单。

报告支持目录导航、表格滚动、图片点击放大，并针对桌面和手机布局进行调整。学习记录中验证了 360、736 和 1440 像素宽度，确认页面与图片加载正常。

报告更新命令：

    python scripts/render_report_html.py

## 为什么要做独立审核

生成报告后，不应由负责分析的同一流程直接宣布“结果正确”。更可靠的做法是启动一个独立的只读审核过程，分别检查：

- 代码与统计流程是否一致。
- 报告中的数字能否追溯到表格和模型。
- 图表是否与数据、分组和误差线定义一致。
- 结论是否超出实验设计允许的范围。
- 复现记录是否足以重跑分析。
- HTML 页面能否离线打开，导航、表格和图片是否正常。

## 审核输出方式

审核代理不直接修改项目文件，而是按严重程度整理可执行建议。这样可以把“发现问题和修改问题”分开，避免修改过程中丢失原始证据。

## 本节课最重要的收获

- 报告不是分析的终点，而是证据链的展示界面。
- 可视化必须能回到数据表和统计模型。
- 可复现信息应与结论同等重要。
- AI 适合生成、检查和串联流程，但最终结论仍要由数据和方法约束。`,
        tags: ["HTML 报告", "项目审核", "可复现分析", "数据可视化"],
        createdAt: now - DAY,
        updatedAt: now - 6 * MINUTE,
        favorite: false,
        trashed: false
      }
    ];
  }

  function loadNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const seedNotes = createSeedNotes();
      if (!raw) return seedNotes;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return seedNotes;
      const storedNotes = parsed.map(normalizeNote);
      if (localStorage.getItem(SEED_VERSION_KEY) !== SEED_VERSION) {
        const existingIds = new Set(storedNotes.map(note => note.id));
        storedNotes.push(...seedNotes.filter(note => !existingIds.has(note.id)));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storedNotes));
        localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
      }
      return storedNotes;
    } catch {
      return createSeedNotes();
    }
  }

  function normalizeNote(note) {
    const now = Date.now();
    return {
      id: String(note.id || `note-${now}-${Math.random().toString(16).slice(2)}`),
      title: String(note.title || ""),
      content: String(note.content || ""),
      tags: Array.isArray(note.tags) ? note.tags.map(String).filter(Boolean).slice(0, 12) : [],
      createdAt: Number(note.createdAt) || now,
      updatedAt: Number(note.updatedAt) || Number(note.createdAt) || now,
      favorite: Boolean(note.favorite),
      trashed: Boolean(note.trashed)
    };
  }

  function loadPreferences() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  let notes = loadNotes();
  const preferences = loadPreferences();
  const initialTheme = preferences.theme
    || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  const state = {
    view: "all",
    tag: null,
    query: "",
    sort: "recent",
    selectedId: null,
    mode: "edit",
    aiOpen: window.innerWidth > 1250 && preferences.aiOpen !== false,
    theme: initialTheme,
    messages: [],
    saveTimer: null,
    saveStateTimer: null
  };

  const activeNotes = () => notes.filter(note => !note.trashed);
  const selectedNote = () => notes.find(note => note.id === state.selectedId) || null;

  function sortedActiveNotes() {
    return activeNotes().sort((a, b) => b.updatedAt - a.updatedAt);
  }

  state.selectedId = sortedActiveNotes()[0]?.id || null;
  document.documentElement.dataset.theme = state.theme;

  const elements = {
    shell: $("#appShell"),
    sidebar: $("#sidebar"),
    mobileScrim: $("#mobileScrim"),
    viewTitle: $("#viewTitle"),
    viewEyebrow: $("#viewEyebrow"),
    viewDescription: $("#viewDescription"),
    notesList: $("#notesList"),
    notesEmpty: $("#notesEmpty"),
    noteCardTemplate: $("#noteCardTemplate"),
    globalSearch: $("#globalSearch"),
    noteCountText: $("#noteCountText"),
    allCount: $("#allCount"),
    favoriteCount: $("#favoriteCount"),
    trashCount: $("#trashCount"),
    tagNav: $("#tagNav"),
    breadcrumbView: $("#breadcrumbView"),
    breadcrumbTitle: $("#breadcrumbTitle"),
    titleInput: $("#titleInput"),
    contentInput: $("#contentInput"),
    renderedContent: $("#renderedContent"),
    writingSurface: $("#writingSurface"),
    tagEditor: $("#tagEditor"),
    noteStatusLabel: $("#noteStatusLabel"),
    noteDate: $("#noteDate"),
    wordCount: $("#wordCount"),
    readingTime: $("#readingTime"),
    lastModifiedText: $("#lastModifiedText"),
    saveState: $("#saveState"),
    favoriteBtn: $("#favoriteBtn"),
    aiPanel: $("#aiPanel"),
    aiSummary: $("#aiSummary"),
    aiKeywords: $("#aiKeywords"),
    aiTasks: $("#aiTasks"),
    taskCount: $("#taskCount"),
    relatedNotes: $("#relatedNotes"),
    chatLog: $("#chatLog"),
    chatInput: $("#chatInput"),
    aiToggleBtn: $("#aiToggleBtn"),
    popoverMenu: $("#popoverMenu"),
    tagPopover: $("#tagPopover"),
    tagInput: $("#tagInput"),
    toastRegion: $("#toastRegion"),
    storageUsage: $("#storageUsage"),
    storageBar: $("#storageBar"),
    dailyQuote: $("#dailyQuote"),
    deleteMenuLabel: $("#deleteMenuLabel"),
    importInput: $("#importInput"),
    themeBtn: $("#themeBtn")
  };

  function init() {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      }
      if (!localStorage.getItem(SEED_VERSION_KEY)) {
        localStorage.setItem(SEED_VERSION_KEY, SEED_VERSION);
      }
    } catch {
      // The application can continue in memory if local storage is unavailable.
    }
    bindEvents();
    renderAll();
    resizeTitle();
    resizeContent();
    setEditorMode(state.mode);
    setAiOpen(state.aiOpen, false);
    registerServiceWorker();
  }

  function bindEvents() {
    $("#newNoteBtn").addEventListener("click", () => createNote());
    $("#emptyNewBtn").addEventListener("click", () => createNote());
    $("#mobileMenuBtn").addEventListener("click", openSidebar);
    $("#sidebarClose").addEventListener("click", closeSidebar);
    elements.mobileScrim.addEventListener("click", closeSidebar);

    $$(".nav-item").forEach(button => {
      button.addEventListener("click", () => {
        switchView(button.dataset.view);
        closeSidebar();
      });
    });

    elements.globalSearch.addEventListener("input", event => {
      state.query = event.target.value.trim();
      syncSelection();
      renderList();
      renderEditor();
      renderAI();
    });

    $$(".filter-chip").forEach(button => {
      button.addEventListener("click", () => {
        state.sort = button.dataset.sort;
        $$(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
        renderList();
      });
    });

    elements.notesList.addEventListener("click", handleNoteListClick);
    elements.titleInput.addEventListener("input", handleTitleInput);
    elements.contentInput.addEventListener("input", handleContentInput);
    elements.titleInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        elements.contentInput.focus();
      }
    });

    $$(".mode-button").forEach(button => {
      button.addEventListener("click", () => setEditorMode(button.dataset.mode));
    });

    elements.favoriteBtn.addEventListener("click", toggleFavorite);
    elements.themeBtn.addEventListener("click", toggleTheme);
    elements.aiToggleBtn.addEventListener("click", () => setAiOpen(!state.aiOpen));
    $("#aiCloseBtn").addEventListener("click", () => setAiOpen(false));
    $("#refreshSummaryBtn").addEventListener("click", () => {
      renderAI();
      toast("已重新提炼这篇笔记", "spark");
    });

    $("#workspaceMoreBtn").addEventListener("click", event => {
      event.stopPropagation();
      showMenu(event.currentTarget);
    });
    $("#listMoreBtn").addEventListener("click", event => {
      event.stopPropagation();
      showMenu(event.currentTarget);
    });
    elements.popoverMenu.addEventListener("click", handleMenuAction);

    $("#addTagBtn").addEventListener("click", event => {
      event.stopPropagation();
      openTagPopover(event.currentTarget);
    });
    $("#tagHintBtn").addEventListener("click", event => {
      event.stopPropagation();
      if (!selectedNote()) {
        toast("先选择一篇笔记，再添加标签");
        return;
      }
      openTagPopover(event.currentTarget);
    });
    $("#tagConfirmBtn").addEventListener("click", addTagFromInput);
    elements.tagInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        addTagFromInput();
      }
    });

    $("#chatForm").addEventListener("submit", event => {
      event.preventDefault();
      const question = elements.chatInput.value.trim();
      if (question) sendQuestion(question);
    });

    $("#quickPrompts").addEventListener("click", event => {
      const button = event.target.closest("button");
      if (button) sendQuestion(button.textContent.trim());
    });

    elements.relatedNotes.addEventListener("click", event => {
      const button = event.target.closest("[data-note-id]");
      if (!button) return;
      selectNote(button.dataset.noteId, true);
    });

    $("#backToListBtn").addEventListener("click", closeMobileNote);
    $("#quoteRefresh").addEventListener("click", refreshQuote);
    elements.importInput.addEventListener("change", importBackup);

    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("keydown", handleKeyboard);
    window.addEventListener("resize", handleResize);
    window.addEventListener("beforeunload", persistNotes);
  }

  function renderAll() {
    renderNavigation();
    renderList();
    renderEditor();
    renderAI();
    renderChat();
    updateStorageUsage();
  }

  function viewMeta() {
    const map = {
      all: { title: "全部笔记", eyebrow: "YOUR LIBRARY", description: "收好每一个正在生长的想法。" },
      favorites: { title: "我的收藏", eyebrow: "CURATED THOUGHTS", description: "值得反复回来阅读的内容。" },
      insights: { title: "知识洞察", eyebrow: "AI OVERVIEW", description: "从已有笔记里发现连接和下一步。" },
      trash: { title: "回收站", eyebrow: "RECENTLY REMOVED", description: "暂时放下的内容，也还可以重新拾起。" },
      tag: { title: state.tag || "标签", eyebrow: "TOPIC COLLECTION", description: "沿着同一个主题，找到想法的来路。" }
    };
    return map[state.view] || map.all;
  }

  function renderNavigation() {
    const meta = viewMeta();
    elements.viewTitle.textContent = meta.title;
    elements.viewEyebrow.textContent = meta.eyebrow;
    elements.viewDescription.textContent = meta.description;
    elements.breadcrumbView.textContent = meta.title;
    elements.allCount.textContent = String(activeNotes().length);
    elements.favoriteCount.textContent = String(activeNotes().filter(note => note.favorite).length);
    elements.trashCount.textContent = String(notes.filter(note => note.trashed).length);
    elements.noteCountText.textContent = `${getVisibleNotes().length} 篇笔记`;

    $$(".nav-item").forEach(button => {
      button.classList.toggle("active", button.dataset.view === state.view);
    });

    const tags = buildTagCounts();
    elements.tagNav.replaceChildren();
    tags.forEach(([tag, count]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `tag-nav-item${state.view === "tag" && state.tag === tag ? " active" : ""}`;
      button.innerHTML = `<span class="tag-bullet"></span><span></span><span class="nav-count"></span>`;
      button.children[1].textContent = tag;
      button.children[2].textContent = String(count);
      button.addEventListener("click", () => {
        state.view = "tag";
        state.tag = tag;
        state.query = "";
        elements.globalSearch.value = "";
        syncSelection();
        renderAll();
        closeSidebar();
      });
      elements.tagNav.appendChild(button);
    });
  }

  function buildTagCounts() {
    const counts = new Map();
    activeNotes().forEach(note => {
      note.tags.forEach(tag => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))
      .slice(0, 12);
  }

  function getVisibleNotes() {
    let pool;
    if (state.view === "trash") {
      pool = notes.filter(note => note.trashed);
    } else if (state.view === "favorites") {
      pool = activeNotes().filter(note => note.favorite);
    } else {
      pool = activeNotes();
    }

    if (state.view === "tag" && state.tag) {
      pool = pool.filter(note => note.tags.includes(state.tag));
    }

    if (state.query) {
      const query = state.query.toLocaleLowerCase("zh-CN");
      pool = pool.filter(note => {
        const haystack = `${note.title} ${note.content} ${note.tags.join(" ")}`.toLocaleLowerCase("zh-CN");
        return haystack.includes(query);
      });
    }

    return pool.sort((a, b) => {
      if (state.sort === "title") return (a.title || "无标题").localeCompare(b.title || "无标题", "zh-CN");
      if (state.sort === "created") return b.createdAt - a.createdAt;
      return b.updatedAt - a.updatedAt;
    });
  }

  function syncSelection() {
    const visible = getVisibleNotes();
    if (!visible.some(note => note.id === state.selectedId)) {
      state.selectedId = visible[0]?.id || null;
    }
  }

  function renderList() {
    const visible = getVisibleNotes();
    elements.notesList.replaceChildren();
    elements.notesEmpty.hidden = visible.length > 0;
    elements.notesList.hidden = visible.length === 0;
    elements.noteCountText.textContent = `${visible.length} 篇笔记`;

    visible.forEach(note => {
      const card = elements.noteCardTemplate.content.firstElementChild.cloneNode(true);
      card.dataset.noteId = note.id;
      card.classList.toggle("active", note.id === state.selectedId);
      const main = $(".note-card-main", card);
      main.dataset.noteId = note.id;
      $(".note-type-label", card).textContent = note.trashed ? "已归档" : "笔记";
      $(".note-card-date", card).textContent = formatCardDate(note.updatedAt);
      $(".note-card-title", card).textContent = note.title.trim() || "无标题笔记";
      $(".note-card-excerpt", card).textContent = plainText(note.content).slice(0, 120) || "还没有正文内容";

      const tagWrap = $(".note-card-tags", card);
      note.tags.slice(0, 2).forEach(tag => {
        const chip = document.createElement("span");
        chip.className = "note-card-tag";
        chip.textContent = tag;
        tagWrap.appendChild(chip);
      });

      const star = $(".card-star", card);
      star.dataset.starId = note.id;
      star.classList.toggle("is-favorite", note.favorite);
      star.setAttribute("aria-label", note.favorite ? "取消收藏" : "收藏笔记");
      elements.notesList.appendChild(card);
    });
  }

  function handleNoteListClick(event) {
    const star = event.target.closest(".card-star");
    if (star) {
      event.stopPropagation();
      toggleFavorite(star.dataset.starId);
      return;
    }
    const button = event.target.closest("[data-note-id]");
    if (button) selectNote(button.dataset.noteId);
  }

  function selectNote(id, keepPanel = false) {
    const note = notes.find(item => item.id === id);
    if (!note) return;
    if (state.selectedId !== id) flushSave();
    state.selectedId = id;
    renderList();
    renderEditor();
    renderAI();
    if (!keepPanel && window.innerWidth <= 760) {
      elements.shell.classList.add("note-open");
    }
  }

  function switchView(view) {
    flushSave();
    state.view = view;
    state.tag = null;
    state.query = "";
    elements.globalSearch.value = "";
    if (view === "insights") {
      state.aiOpen = true;
    }
    syncSelection();
    renderAll();
    setAiOpen(state.aiOpen, false);
  }

  function renderEditor() {
    const note = selectedNote();
    if (!note) {
      elements.titleInput.value = "";
      elements.contentInput.value = "";
      elements.titleInput.disabled = false;
      elements.contentInput.disabled = false;
      elements.breadcrumbTitle.textContent = "未选择笔记";
      elements.noteStatusLabel.textContent = "EMPTY";
      elements.noteDate.textContent = "";
      elements.favoriteBtn.disabled = true;
      elements.lastModifiedText.textContent = "选择一篇笔记开始";
      renderTags(null);
      updateWritingStats();
      renderMarkdownInto("");
      return;
    }

    elements.titleInput.value = note.title;
    elements.titleInput.readOnly = note.trashed;
    elements.contentInput.value = note.content;
    elements.contentInput.readOnly = note.trashed;
    elements.breadcrumbTitle.textContent = note.title.trim() || "无标题笔记";
    elements.noteStatusLabel.textContent = note.trashed ? "IN TRASH" : "DRAFT";
    elements.noteDate.textContent = formatFullDate(note.updatedAt);
    elements.favoriteBtn.disabled = note.trashed;
    elements.favoriteBtn.classList.toggle("is-favorite", note.favorite);
    elements.favoriteBtn.setAttribute("aria-pressed", String(note.favorite));
    elements.favoriteBtn.setAttribute("aria-label", note.favorite ? "取消收藏" : "收藏笔记");
    elements.lastModifiedText.textContent = `最近编辑于 ${formatClock(note.updatedAt)}`;
    renderTags(note);
    updateWritingStats(note);
    renderMarkdownInto(note.content);
    resizeTitle();
    resizeContent();
    setEditorMode(note.trashed ? "preview" : state.mode);
  }

  function renderTags(note) {
    elements.tagEditor.replaceChildren();
    if (!note?.tags?.length) return;
    note.tags.forEach(tag => {
      const chip = document.createElement("span");
      chip.className = "editor-tag";
      const label = document.createElement("span");
      label.textContent = tag;
      chip.appendChild(label);
      if (!note.trashed) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.setAttribute("aria-label", `移除标签 ${tag}`);
        remove.innerHTML = `<svg><use href="#i-close"></use></svg>`;
        remove.addEventListener("click", () => removeTag(tag));
        chip.appendChild(remove);
      }
      elements.tagEditor.appendChild(chip);
    });
  }

  function handleTitleInput() {
    const note = selectedNote();
    if (!note || note.trashed) return;
    note.title = elements.titleInput.value;
    note.updatedAt = Date.now();
    elements.breadcrumbTitle.textContent = note.title.trim() || "无标题笔记";
    autoResize(elements.titleInput, 50);
    updateWritingStats(note);
    markDirty();
    renderList();
  }

  function handleContentInput() {
    const note = selectedNote();
    if (!note || note.trashed) return;
    note.content = elements.contentInput.value;
    note.updatedAt = Date.now();
    autoResize(elements.contentInput, 440);
    updateWritingStats(note);
    renderMarkdownInto(note.content);
    markDirty();
    renderList();
  }

  function markDirty() {
    elements.saveState.classList.add("saving");
    elements.saveState.lastChild.textContent = " 保存中";
    clearTimeout(state.saveTimer);
    clearTimeout(state.saveStateTimer);
    state.saveTimer = setTimeout(persistNotes, 350);
  }

  function flushSave() {
    if (state.saveTimer) {
      clearTimeout(state.saveTimer);
      state.saveTimer = null;
      persistNotes();
    }
  }

  function persistNotes() {
    clearTimeout(state.saveTimer);
    state.saveTimer = null;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      updateStorageUsage();
      elements.saveState.classList.remove("saving");
      elements.saveState.lastChild.textContent = " 已保存";
      const note = selectedNote();
      if (note) elements.lastModifiedText.textContent = `最近编辑于 ${formatClock(note.updatedAt)}`;
    } catch {
      elements.saveState.classList.remove("saving");
      elements.saveState.lastChild.textContent = " 无法保存";
      toast("浏览器存储空间已满，请先导出备份");
    }
  }

  function updateWritingStats(note = selectedNote()) {
    const text = note ? `${note.title}\n${note.content}` : "";
    const count = countCharacters(text);
    elements.wordCount.textContent = count.toLocaleString("zh-CN");
    elements.readingTime.textContent = String(Math.max(1, Math.ceil(count / 300)));
  }

  function countCharacters(text) {
    const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length;
    const words = (text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
    return cjk + words;
  }

  function setEditorMode(mode) {
    if (!["edit", "split", "preview"].includes(mode)) mode = "edit";
    const note = selectedNote();
    if (note?.trashed) mode = "preview";
    state.mode = mode;
    elements.writingSurface.classList.remove("edit-mode", "split-mode", "preview-mode");
    elements.writingSurface.classList.add(`${mode}-mode`);
    elements.contentInput.hidden = mode === "preview";
    elements.renderedContent.hidden = mode === "edit";
    $$(".mode-button").forEach(button => {
      const isActive = button.dataset.mode === mode;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
      button.disabled = Boolean(note?.trashed);
    });
    if (mode !== "preview") {
      requestAnimationFrame(() => {
        resizeContent();
        autoResize(elements.contentInput, 440);
      });
    }
  }

  function renderMarkdownInto(content) {
    elements.renderedContent.innerHTML = renderMarkdown(content);
  }

  function resizeTitle() {
    autoResize(elements.titleInput, 50);
  }

  function resizeContent() {
    if (!elements.contentInput.hidden) autoResize(elements.contentInput, 440);
  }

  function autoResize(element, minimum) {
    element.style.height = "auto";
    element.style.height = `${Math.max(minimum, element.scrollHeight)}px`;
  }

  function toggleFavorite(noteId = state.selectedId) {
    const note = notes.find(item => item.id === noteId);
    if (!note || note.trashed) return;
    note.favorite = !note.favorite;
    note.updatedAt = Date.now();
    persistNotes();
    renderNavigation();
    renderList();
    if (note.id === state.selectedId) renderEditor();
    toast(note.favorite ? "已加入收藏" : "已取消收藏", "star");
  }

  function createNote() {
    flushSave();
    const now = Date.now();
    const note = {
      id: `note-${now}-${Math.random().toString(16).slice(2, 8)}`,
      title: "",
      content: "",
      tags: [],
      createdAt: now,
      updatedAt: now,
      favorite: false,
      trashed: false
    };
    notes.unshift(note);
    state.view = "all";
    state.tag = null;
    state.query = "";
    state.sort = "recent";
    state.selectedId = note.id;
    elements.globalSearch.value = "";
    $$(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.sort === "recent"));
    persistNotes();
    renderAll();
    if (window.innerWidth <= 760) elements.shell.classList.add("note-open");
    closeSidebar();
    requestAnimationFrame(() => elements.titleInput.focus());
  }

  function showMenu(anchor) {
    hideTagPopover();
    const alreadyOpen = !elements.popoverMenu.hidden;
    elements.popoverMenu.hidden = true;
    if (alreadyOpen) return;

    const note = selectedNote();
    elements.deleteMenuLabel.textContent = note?.trashed ? "永久删除" : "移至回收站";
    $("#restoreMenuBtn").hidden = !note?.trashed;
    elements.popoverMenu.querySelector('[data-action="duplicate"]').hidden = Boolean(note?.trashed);
    elements.popoverMenu.querySelector('[data-action="export-note"]').hidden = !note;
    elements.popoverMenu.querySelector('[data-action="delete"]').hidden = !note;
    elements.popoverMenu.hidden = false;

    const rect = anchor.getBoundingClientRect();
    const width = elements.popoverMenu.offsetWidth;
    const height = elements.popoverMenu.offsetHeight;
    let left = Math.min(window.innerWidth - width - 12, Math.max(12, rect.right - width));
    let top = rect.bottom + 7;
    if (top + height > window.innerHeight - 12) top = Math.max(12, rect.top - height - 7);
    elements.popoverMenu.style.left = `${left}px`;
    elements.popoverMenu.style.top = `${top}px`;
    anchor.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    elements.popoverMenu.hidden = true;
    $("#workspaceMoreBtn").setAttribute("aria-expanded", "false");
    $("#listMoreBtn").setAttribute("aria-expanded", "false");
  }

  function handleMenuAction(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    closeMenu();
    if (action === "restore") restoreNote();
    if (action === "duplicate") duplicateNote();
    if (action === "export-note") exportCurrentNote();
    if (action === "export-all") exportBackup();
    if (action === "import") elements.importInput.click();
    if (action === "delete") deleteCurrentNote();
  }

  function duplicateNote() {
    const note = selectedNote();
    if (!note) return;
    const now = Date.now();
    const copy = {
      ...note,
      id: `note-${now}-${Math.random().toString(16).slice(2, 8)}`,
      title: `${note.title || "无标题笔记"} · 副本`,
      createdAt: now,
      updatedAt: now,
      trashed: false
    };
    notes.unshift(copy);
    state.selectedId = copy.id;
    state.view = "all";
    persistNotes();
    renderAll();
    toast("已创建笔记副本", "copy");
  }

  function deleteCurrentNote() {
    const note = selectedNote();
    if (!note) {
      toast("当前没有可删除的笔记");
      return;
    }
    if (note.trashed) {
      if (!window.confirm(`确定永久删除「${note.title || "无标题笔记"}」吗？此操作无法撤销。`)) return;
      notes = notes.filter(item => item.id !== note.id);
      state.selectedId = notes.filter(item => item.trashed)[0]?.id
        || (activeNotes()[0]?.id || null);
      persistNotes();
      renderAll();
      toast("笔记已永久删除");
      return;
    }
    note.trashed = true;
    note.updatedAt = Date.now();
    state.selectedId = getVisibleNotes().find(item => item.id !== note.id)?.id || null;
    persistNotes();
    renderAll();
    toast("已移至回收站", "trash");
  }

  function restoreNote() {
    const note = selectedNote();
    if (!note?.trashed) return;
    note.trashed = false;
    note.updatedAt = Date.now();
    state.view = "all";
    persistNotes();
    renderAll();
    toast("笔记已恢复", "notes");
  }

  function exportCurrentNote() {
    const note = selectedNote();
    if (!note) {
      toast("当前没有可导出的笔记");
      return;
    }
    const title = note.title.trim() || "无标题笔记";
    const content = `# ${title}\n\n${note.content}`.trim();
    downloadFile(`${safeFileName(title)}.md`, content, "text/markdown;charset=utf-8");
    toast("Markdown 笔记已导出", "download");
  }

  function exportBackup() {
    flushSave();
    const payload = JSON.stringify({
      app: "知屿",
      version: 1,
      exportedAt: new Date().toISOString(),
      notes
    }, null, 2);
    const date = new Date().toISOString().slice(0, 10);
    downloadFile(`zhiyu-backup-${date}.json`, payload, "application/json;charset=utf-8");
    toast("全部笔记已备份", "folder");
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function safeFileName(name) {
    return name.replace(/[\\/:*?"<>|]/g, "-").slice(0, 70);
  }

  async function importBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const imported = Array.isArray(parsed) ? parsed : parsed.notes;
      if (!Array.isArray(imported) || !imported.length) throw new Error("invalid");
      if (!window.confirm(`找到 ${imported.length} 篇笔记。是否合并到当前知识库？`)) return;

      const existingIds = new Set(notes.map(note => note.id));
      imported.forEach(raw => {
        const note = normalizeNote(raw);
        if (existingIds.has(note.id)) {
          note.id = `note-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
        }
        existingIds.add(note.id);
        notes.unshift(note);
      });
      state.view = "all";
      state.selectedId = notes[0]?.id || null;
      persistNotes();
      renderAll();
      toast(`已成功导入 ${imported.length} 篇笔记`, "upload");
    } catch {
      toast("无法读取该文件，请选择知屿导出的 JSON 备份");
    }
  }

  function openTagPopover(anchor) {
    closeMenu();
    hideTagPopover();
    elements.tagInput.value = "";
    elements.tagPopover.hidden = false;
    const rect = anchor.getBoundingClientRect();
    const width = elements.tagPopover.offsetWidth;
    const height = elements.tagPopover.offsetHeight;
    let left = Math.min(window.innerWidth - width - 12, Math.max(12, rect.left));
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 12) top = rect.top - height - 8;
    elements.tagPopover.style.left = `${left}px`;
    elements.tagPopover.style.top = `${top}px`;
    setTimeout(() => elements.tagInput.focus(), 0);
  }

  function hideTagPopover() {
    elements.tagPopover.hidden = true;
  }

  function addTagFromInput() {
    const note = selectedNote();
    if (!note || note.trashed) {
      hideTagPopover();
      return;
    }
    const tag = elements.tagInput.value.trim().replace(/^#/, "").slice(0, 18);
    if (!tag) return;
    if (!note.tags.includes(tag)) {
      note.tags.push(tag);
      note.updatedAt = Date.now();
      persistNotes();
      renderTags(note);
      renderNavigation();
      renderList();
      toast(`已添加标签「${tag}」`, "tag");
    } else {
      toast("这个标签已经存在");
    }
    hideTagPopover();
  }

  function removeTag(tag) {
    const note = selectedNote();
    if (!note) return;
    note.tags = note.tags.filter(item => item !== tag);
    note.updatedAt = Date.now();
    persistNotes();
    renderTags(note);
    renderNavigation();
    renderList();
    toast("标签已移除");
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = state.theme;
    savePreferences();
  }

  function savePreferences() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        theme: state.theme,
        aiOpen: state.aiOpen
      }));
    } catch {
      // Preferences are optional; notes still work when storage is unavailable.
    }
  }

  function setAiOpen(open, persist = true) {
    state.aiOpen = Boolean(open);
    elements.aiPanel.hidden = !state.aiOpen;
    $("#workspaceBody").classList.toggle("ai-closed", !state.aiOpen);
    elements.aiToggleBtn.setAttribute("aria-pressed", String(state.aiOpen));
    if (persist) savePreferences();
  }

  function openSidebar() {
    elements.shell.classList.add("sidebar-open");
  }

  function closeSidebar() {
    elements.shell.classList.remove("sidebar-open");
  }

  function closeMobileNote() {
    elements.shell.classList.remove("note-open");
    renderList();
  }

  function handleResize() {
    closeMenu();
    hideTagPopover();
    if (window.innerWidth > 760) elements.shell.classList.remove("note-open");
  }

  function handleDocumentClick(event) {
    if (!event.target.closest("#popoverMenu") && !event.target.closest("#workspaceMoreBtn") && !event.target.closest("#listMoreBtn")) {
      closeMenu();
    }
    if (!event.target.closest("#tagPopover") && !event.target.closest("#addTagBtn") && !event.target.closest("#tagHintBtn")) {
      hideTagPopover();
    }
  }

  function handleKeyboard(event) {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable;

    if (event.key === "Escape") {
      closeMenu();
      hideTagPopover();
      closeSidebar();
      if (state.aiOpen && window.innerWidth <= 1250) setAiOpen(false);
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
      event.preventDefault();
      persistNotes();
      toast("笔记已保存", "check");
      return;
    }
    if (isTyping) return;
    if (event.key === "/") {
      event.preventDefault();
      if (window.innerWidth <= 760) elements.shell.classList.remove("note-open");
      elements.globalSearch.focus();
    }
    if (event.key.toLowerCase() === "n") {
      event.preventDefault();
      createNote();
    }
  }

  function refreshQuote() {
    const current = elements.dailyQuote.textContent;
    const available = quotes.filter(quote => quote !== current);
    elements.dailyQuote.textContent = available[Math.floor(Math.random() * available.length)];
  }

  function updateStorageUsage() {
    let size = 0;
    try {
      size = new Blob([JSON.stringify(notes)]).size;
    } catch {
      size = new TextEncoder().encode(JSON.stringify(notes)).length;
    }
    elements.storageUsage.textContent = size < 1024 ? `${size} B` : `${(size / 1024).toFixed(1)} KB`;
    elements.storageBar.style.width = `${Math.max(2, Math.min(100, (size / MAX_STORAGE) * 100))}%`;
  }

  function toast(message, icon = "info") {
    const item = document.createElement("div");
    item.className = "toast";
    item.innerHTML = `<svg><use href="#i-${icon}"></use></svg><span></span>`;
    $("span", item).textContent = message;
    elements.toastRegion.appendChild(item);
    setTimeout(() => {
      item.classList.add("leaving");
      setTimeout(() => item.remove(), 190);
    }, 2400);
  }

  // ---------- Local AI ----------

  function renderAI() {
    const note = selectedNote();
    if (!note) {
      elements.aiSummary.textContent = "选择或创建一篇笔记，我会帮你提炼核心内容。";
      elements.aiKeywords.replaceChildren();
      elements.taskCount.textContent = "0";
      elements.aiTasks.innerHTML = `<li class="ai-placeholder">正文中的待办与行动承诺会出现在这里。</li>`;
      elements.relatedNotes.innerHTML = `<p class="ai-placeholder">创建更多笔记后，这里会出现概念之间的连接。</p>`;
      return;
    }

    const clean = plainText(note.content);
    const keywords = extractKeywords(`${note.title} ${note.content} ${note.tags.join(" ")}`, 6);
    const summary = summarize(note.content, keywords);
    const tasks = extractTasks(note.content);
    const related = findRelatedNotes(note, keywords);

    elements.aiSummary.textContent = summary || "这篇笔记还没有足够的文字供我提炼。写下几个想法试试。";
    elements.aiKeywords.replaceChildren();
    keywords.slice(0, 5).forEach(keyword => {
      const chip = document.createElement("span");
      chip.className = "keyword-chip";
      chip.textContent = `# ${keyword}`;
      elements.aiKeywords.appendChild(chip);
    });
    if (!keywords.length && clean.length < 30) {
      const hint = document.createElement("span");
      hint.className = "ai-placeholder";
      hint.textContent = "关键词会在内容增加后自动出现";
      elements.aiKeywords.appendChild(hint);
    }

    elements.taskCount.textContent = String(tasks.length);
    elements.aiTasks.replaceChildren();
    if (tasks.length) {
      tasks.slice(0, 4).forEach(task => {
        const item = document.createElement("li");
        item.textContent = task;
        elements.aiTasks.appendChild(item);
      });
    } else {
      const item = document.createElement("li");
      item.className = "ai-placeholder";
      item.textContent = "暂未发现明确的行动项。";
      elements.aiTasks.appendChild(item);
    }

    elements.relatedNotes.replaceChildren();
    if (related.length) {
      related.forEach(({ note: relatedNote, shared }) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "related-note";
        button.dataset.noteId = relatedNote.id;
        button.innerHTML = `
          <span class="related-icon"><svg><use href="#i-link"></use></svg></span>
          <span class="related-copy"><strong></strong><span></span></span>
          <span class="match-pill"></span>`;
        $("strong", button).textContent = relatedNote.title || "无标题笔记";
        $(".related-copy span", button).textContent = shared.slice(0, 2).join(" · ") || familyLabel(relatedNote.updatedAt);
        $(".match-pill", button).textContent = `${Math.min(99, 58 + shared.length * 9)}%`;
        elements.relatedNotes.appendChild(button);
      });
    } else {
      const empty = document.createElement("p");
      empty.className = "ai-placeholder";
      empty.textContent = "继续记录，更多概念连接会在这里浮现。";
      elements.relatedNotes.appendChild(empty);
    }
  }

  function extractKeywords(text, limit = 8) {
    const cleaned = String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#>*_`~[\]()|-]/g, " ")
      .replace(/https?:\/\/\S+/g, " ");
    const weighted = [];
    const headings = String(text || "").match(/^#{1,4}\s+(.+)$/gm) || [];
    headings.forEach(line => weighted.push(line.replace(/^#+\s+/, ""), line.replace(/^#+\s+/, "")));

    let tokens = [];
    if ("Segmenter" in Intl) {
      const segmenter = new Intl.Segmenter("zh-CN", { granularity: "word" });
      tokens = Array.from(segmenter.segment(cleaned))
        .filter(segment => segment.isWordLike)
        .map(segment => segment.segment.trim().toLowerCase());
    } else {
      tokens = cleaned.match(/[\u3400-\u9fff]{2,8}|[A-Za-z][A-Za-z0-9.+#-]{2,}/g) || [];
    }

    const counts = new Map();
    [...tokens, ...weighted].forEach(token => {
      const word = token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+#.-]+$/gu, "");
      if (word.length < 2 || stopWords.has(word.toLowerCase())) return;
      if (/^\d+$/.test(word)) return;
      const normalized = /[a-z]/i.test(word) ? word.toLowerCase() : word;
      counts.set(normalized, (counts.get(normalized) || 0) + 1);
    });

    return Array.from(counts.entries())
      .filter(([word]) => !stopWords.has(word))
      .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
      .slice(0, limit)
      .map(([word]) => word);
  }

  function summarize(content, keywords = []) {
    const cleaned = plainText(content)
      .replace(/^(TODO|待办)[:：]?\s*/gim, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleaned) return "";
    const sentenceMatches = cleaned.match(/[^。！？!?；;\n]+[。！？!?；;]?/g) || [cleaned];
    const sentences = sentenceMatches
      .map(sentence => sentence.trim())
      .filter(sentence => sentence.length >= 8 && !/^\|?\s*[-| :]+\s*$/.test(sentence));
    if (!sentences.length) return cleaned.slice(0, 110) + (cleaned.length > 110 ? "…" : "");

    const scores = sentences.map((sentence, index) => {
      const keywordScore = keywords.reduce((score, keyword) => (
        sentence.toLocaleLowerCase("zh-CN").includes(keyword.toLocaleLowerCase("zh-CN"))
          ? score + 2
          : score
      ), 0);
      const positionBonus = index === 0 ? 1.2 : Math.max(0, 0.5 - index * 0.08);
      const lengthPenalty = sentence.length > 105 ? -0.8 : 0;
      return { sentence, index, score: keywordScore + positionBonus + lengthPenalty };
    });

    const chosen = scores
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .sort((a, b) => a.index - b.index)
      .map(item => item.sentence);
    const output = chosen.join(" ");
    return output.length > 155 ? `${output.slice(0, 154).trim()}…` : output;
  }

  function extractTasks(content) {
    const tasks = [];
    String(content || "").split(/\r?\n/).forEach(rawLine => {
      const line = rawLine.trim();
      const taskMatch = line.match(/^[-*]\s+\[([ xX])\]\s+(.+)$/);
      if (taskMatch) {
        if (taskMatch[1].toLowerCase() !== "x") tasks.push(taskMatch[2].replace(/[*_`]/g, "").trim());
        return;
      }
      if (/^TODO[:：]/i.test(line)) {
        tasks.push(line.replace(/^TODO[:：]\s*/i, ""));
        return;
      }
      if (!/^(#|>|```|\|)/.test(line) && /(下一步|待办|记得|需要|应该|计划|截止|行动项)/.test(line)) {
        const cleaned = line
          .replace(/^[-*]\s+/, "")
          .replace(/[*_`]/g, "")
          .replace(/^(下一步|待办)[:：]\s*/, "");
        if (cleaned.length >= 6 && cleaned.length <= 70) tasks.push(cleaned);
      }
    });
    return Array.from(new Set(tasks)).slice(0, 6);
  }

  function findRelatedNotes(current, keywords = []) {
    const currentKeywords = new Set(keywords);
    return activeNotes()
      .filter(note => note.id !== current.id)
      .map(note => {
        const otherKeywords = new Set(extractKeywords(`${note.title} ${note.content} ${note.tags.join(" ")}`, 12));
        const shared = [...currentKeywords].filter(keyword => otherKeywords.has(keyword));
        const tagShared = note.tags.filter(tag => current.tags.includes(tag));
        const score = shared.length * 2 + tagShared.length * 1.5;
        return { note, shared: [...new Set([...tagShared, ...shared])], score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score || b.note.updatedAt - a.note.updatedAt)
      .slice(0, 2);
  }

  function renderChat() {
    elements.chatLog.replaceChildren();
    if (!state.messages.length) {
      elements.chatLog.appendChild(createChatMessage({
        role: "assistant",
        text: "你好，我已读过你的全部笔记。试着问我「最近在思考什么」或「有哪些待办」。"
      }));
      return;
    }
    state.messages.forEach(message => {
      elements.chatLog.appendChild(createChatMessage(message));
    });
    elements.chatLog.scrollTop = elements.chatLog.scrollHeight;
  }

  function createChatMessage(message) {
    const wrapper = document.createElement("div");
    wrapper.className = `chat-message ${message.role}`;
    if (message.role === "assistant") {
      const avatar = document.createElement("span");
      avatar.className = "message-avatar";
      avatar.innerHTML = `<svg><use href="#i-spark"></use></svg>`;
      wrapper.appendChild(avatar);
    }
    const bubble = document.createElement("div");
    bubble.style.whiteSpace = "pre-wrap";
    bubble.textContent = message.text;
    wrapper.appendChild(bubble);
    if (message.noteId) {
      const link = document.createElement("button");
      link.type = "button";
      link.textContent = "打开相关笔记";
      link.addEventListener("click", () => selectNote(message.noteId, true));
      bubble.appendChild(document.createElement("br"));
      bubble.appendChild(link);
    }
    return wrapper;
  }

  function sendQuestion(question) {
    const trimmed = question.trim();
    if (!trimmed) return;
    elements.chatInput.value = "";
    state.messages.push({ role: "user", text: trimmed });
    if (state.messages.length > 8) state.messages.shift();
    renderChat();

    const typing = createChatMessage({ role: "assistant", text: "正在检索你的笔记…" });
    typing.classList.add("typing");
    elements.chatLog.appendChild(typing);
    elements.chatLog.scrollTop = elements.chatLog.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const answer = answerQuestion(trimmed);
      state.messages.push({ role: "assistant", ...answer });
      if (state.messages.length > 8) state.messages.shift();
      renderChat();
    }, 380);
  }

  function answerQuestion(question) {
    const q = question.toLocaleLowerCase("zh-CN");
    const current = selectedNote();
    const pool = activeNotes();

    if (/(待办|任务|行动|要做|todo)/i.test(question)) {
      const taskLines = pool
        .flatMap(note => extractTasks(note.content).map(task => ({ note, task })))
        .slice(0, 5);
      if (!taskLines.length) return { text: "我在现有笔记里没有找到明确的待办事项。可以用「- [ ] 任务」的格式记录，我会在下次提问时找到它们。" };
      return {
        text: `我从 ${new Set(taskLines.map(item => item.note.id)).size} 篇笔记中找到了这些行动项：\n\n${taskLines.map((item, index) => `${index + 1}. ${item.task}（${item.note.title || "无标题"}）`).join("\n")}`,
        noteId: taskLines[0].note.id
      };
    }

    if (/(总结|概括|摘要|提炼).*(当前|这篇|本页)/.test(q) || /^(总结|摘要)/.test(q)) {
      if (!current) return { text: "先选择一篇笔记，我就能为你提炼它的核心内容。" };
      const keywords = extractKeywords(`${current.title} ${current.content}`, 5);
      return {
        text: summarize(current.content, keywords) || "这篇笔记暂时还没有足够内容可以总结。",
        noteId: current.id
      };
    }

    if (/(最近|这几天|近期).*(思考|关注|研究|写)/.test(q) || /最近在思考什么/.test(q)) {
      const recent = sortedActiveNotes().slice(0, 3);
      if (!recent.length) return { text: "你的知识库还是空的。先写下一篇笔记，我就能观察最近的主题变化。" };
      return {
        text: `从最近的编辑记录看，你主要在思考：\n\n${recent.map(note => `• ${note.title || "无标题笔记"}：${summarize(note.content, extractKeywords(note.content, 4)).slice(0, 65)}`).join("\n")}`,
        noteId: recent[0].id
      };
    }

    const questionKeywords = extractKeywords(question, 10);
    const scored = pool.map(note => {
      const text = `${note.title} ${note.content} ${note.tags.join(" ")}`.toLocaleLowerCase("zh-CN");
      const directHits = questionKeywords.filter(keyword => text.includes(keyword.toLocaleLowerCase("zh-CN")));
      const phraseHits = q.split(/[\s，。！？、]+/).filter(part => part.length >= 2 && text.includes(part));
      const titleBonus = questionKeywords.some(keyword => note.title.toLocaleLowerCase("zh-CN").includes(keyword.toLocaleLowerCase("zh-CN"))) ? 2 : 0;
      return { note, score: directHits.length * 2 + phraseHits.length + titleBonus };
    }).sort((a, b) => b.score - a.score || b.note.updatedAt - a.note.updatedAt);

    const best = scored[0];
    if (best?.score > 0) {
      const keywords = extractKeywords(best.note.content, 5);
      const summary = summarize(best.note.content, keywords);
      return {
        text: `我在「${best.note.title || "无标题笔记"}」中找到了相关内容：\n\n${summary}`,
        noteId: best.note.id
      };
    }

    return {
      text: "暂时没有找到足够相关的内容。你可以换一个更具体的关键词，或先写下与这个问题有关的想法。"
    };
  }

  // ---------- Markdown ----------

  function renderMarkdown(markdown) {
    const source = String(markdown || "").replace(/\r\n?/g, "\n");
    if (!source.trim()) {
      return `<p style="color: var(--muted)">预览会在这里实时呈现。</p>`;
    }
    const lines = source.split("\n");
    const output = [];
    let index = 0;

    while (index < lines.length) {
      const line = lines[index];
      if (!line.trim()) {
        index += 1;
        continue;
      }

      const fence = line.match(/^```([\w-]*)\s*$/);
      if (fence) {
        const code = [];
        index += 1;
        while (index < lines.length && !/^```\s*$/.test(lines[index])) {
          code.push(lines[index]);
          index += 1;
        }
        if (index < lines.length) index += 1;
        output.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        continue;
      }

      const heading = line.match(/^(#{1,3})\s+(.+)$/);
      if (heading) {
        const level = heading[1].length;
        output.push(`<h${level}>${formatInline(heading[2])}</h${level}>`);
        index += 1;
        continue;
      }

      if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) {
        output.push("<hr>");
        index += 1;
        continue;
      }

      if (/^\s*>\s?/.test(line)) {
        const quote = [];
        while (index < lines.length && /^\s*>\s?/.test(lines[index])) {
          quote.push(lines[index].replace(/^\s*>\s?/, ""));
          index += 1;
        }
        output.push(`<blockquote>${quote.map(formatInline).join("<br>")}</blockquote>`);
        continue;
      }

      if (/^\s*[-*+]\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^\s*[-*+]\s+/.test(lines[index])) {
          const raw = lines[index].replace(/^\s*[-*+]\s+/, "");
          const task = raw.match(/^\[([ xX])\]\s+(.+)$/);
          if (task) {
            const checked = task[1].toLowerCase() === "x";
            items.push(`<li class="task-item${checked ? " done" : ""}"><span class="task-box" aria-hidden="true">${checked ? "✓" : ""}</span><span>${formatInline(task[2])}</span></li>`);
          } else {
            items.push(`<li>${formatInline(raw)}</li>`);
          }
          index += 1;
        }
        output.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      if (/^\s*\d+[.)]\s+/.test(line)) {
        const items = [];
        while (index < lines.length && /^\s*\d+[.)]\s+/.test(lines[index])) {
          items.push(`<li>${formatInline(lines[index].replace(/^\s*\d+[.)]\s+/, ""))}</li>`);
          index += 1;
        }
        output.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      if (
        line.includes("|")
        && index + 1 < lines.length
        && /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1])
      ) {
        const parseCells = row => row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map(cell => cell.trim());
        const headers = parseCells(line);
        const rows = [];
        index += 2;
        while (index < lines.length && lines[index].includes("|") && lines[index].trim()) {
          rows.push(parseCells(lines[index]));
          index += 1;
        }
        const head = `<thead><tr>${headers.map(cell => `<th>${formatInline(cell)}</th>`).join("")}</tr></thead>`;
        const body = `<tbody>${rows.map(row => `<tr>${headers.map((_, cellIndex) => `<td>${formatInline(row[cellIndex] || "")}</td>`).join("")}</tr>`).join("")}</tbody>`;
        output.push(`<div class="table-wrap"><table>${head}${body}</table></div>`);
        continue;
      }

      const paragraph = [line];
      index += 1;
      while (
        index < lines.length
        && lines[index].trim()
        && !/^(#{1,3})\s+/.test(lines[index])
        && !/^\s*[-*+]\s+/.test(lines[index])
        && !/^\s*\d+[.)]\s+/.test(lines[index])
        && !/^\s*>\s?/.test(lines[index])
        && !/^```/.test(lines[index])
        && !/^\s*(---+|\*\*\*+|___+)\s*$/.test(lines[index])
      ) {
        paragraph.push(lines[index]);
        index += 1;
      }
      output.push(`<p>${paragraph.map(formatInline).join("<br>")}</p>`);
    }

    return output.join("\n");
  }

  function formatInline(text) {
    const codeTokens = [];
    let safe = escapeHtml(text);

    safe = safe.replace(/`([^`\n]+)`/g, (_, code) => {
      const token = `%%CODE${codeTokens.length}%%`;
      codeTokens.push(`<code>${code}</code>`);
      return token;
    });

    safe = safe.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => (
      `<a href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
    ));
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    safe = safe.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    safe = safe.replace(/~~([^~]+)~~/g, "<s>$1</s>");
    safe = safe.replace(/==([^=]+)==/g, "<mark>$1</mark>");

    codeTokens.forEach((code, index) => {
      safe = safe.replace(`%%CODE${index}%%`, code);
    });
    return safe;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value).replace(/`/g, "&#096;");
  }

  function plainText(markdown) {
    return String(markdown || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/^\s*>\s?/gm, "")
      .replace(/^\s*[-*+]\s+\[[ xX]\]\s+/gm, "")
      .replace(/^\s*[-*+]\s+/gm, "")
      .replace(/^\s*\d+[.)]\s+/gm, "")
      .replace(/[|*_`~=#]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // ---------- Formatting ----------

  function formatClock(timestamp) {
    return new Intl.DateTimeFormat("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date(timestamp));
  }

  function formatCardDate(timestamp) {
    const diff = Date.now() - timestamp;
    if (diff < MINUTE) return "刚刚";
    if (diff < HOUR) return `${Math.floor(diff / MINUTE)} 分钟前`;
    if (diff < DAY) return `${Math.floor(diff / HOUR)} 小时前`;
    if (diff < 2 * DAY) return "昨天";
    return new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric" }).format(new Date(timestamp));
  }

  function formatFullDate(timestamp) {
    return new Intl.DateTimeFormat("zh-CN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date(timestamp));
  }

  function familyLabel(timestamp) {
    return `${formatCardDate(timestamp)}编辑`;
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // The app remains fully functional without offline caching.
      });
    }
  }

  init();
})();
