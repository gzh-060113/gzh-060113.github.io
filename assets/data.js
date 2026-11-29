/* ============================================================
 * 站点内容配置：以后只改这个文件，不用动 HTML / JS
 * ============================================================ */
window.PORTFOLIO_DATA = {
  profile: {
    name: "龚子恒",
    email: "you@example.com",          // TODO: 发布前换成你的真实邮箱
    github: "https://github.com/gzh-060113", // GitHub 主页
    typingRoles: ["持续写代码的人", "系统方向学习者", "Win32 实践者", "把想法落地的人"]
  },

  projects: [
    {
      icon: "⚙",
      title: "进程创建与控制实验",
      year: "2026",
      desc: "基于 Visual C++ 与 Win32 API 实现进程创建、进程信息查询与进程树输出，配套完整实验报告与可运行源码。",
      tags: ["C++", "Win32 API", "Visual Studio"],
      status: "已完成",
      statusType: "done",
      link: "#",
      linkText: "查看说明"
    },
    {
      icon: "◈",
      title: "个人技术主页",
      year: "2026",
      desc: "本站。零依赖静态页面，支持深色模式、响应式布局与数据驱动内容，可直接部署到 GitHub Pages。",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      status: "持续更新",
      statusType: "doing",
      link: "#",
      linkText: "源码"
    },
    {
      icon: "✎",
      title: "算法练习笔记",
      year: "2026",
      desc: "整理数据结构与算法练习的代码、思路与复杂度分析，逐步沉淀成一份自己能反复查阅的资料。",
      tags: ["C / C++", "数据结构", "算法"],
      status: "规划中",
      statusType: "later",
      link: "#",
      linkText: "敬请期待"
    }
  ],

  skillGroups: [
    {
      title: "编程语言",
      hint: "日常使用与熟悉程度",
      items: [
        { name: "C / C++", level: 80, note: "常用" },
        { name: "JavaScript", level: 65, note: "熟悉" },
        { name: "Python", level: 60, note: "熟悉" },
        { name: "HTML / CSS", level: 70, note: "熟悉" }
      ]
    },
    {
      title: "系统与工具",
      hint: "课程实践与开发流程",
      items: [
        { name: "Win32 API", level: 70, note: "实践中" },
        { name: "Visual Studio", level: 75, note: "常用" },
        { name: "Git / GitHub", level: 68, note: "熟悉" },
        { name: "Windows 环境", level: 82, note: "常用" }
      ]
    },
    {
      title: "课程基础",
      hint: "正在打牢的部分",
      items: [
        { name: "操作系统原理", level: 72, note: "在学" },
        { name: "数据结构", level: 68, note: "在学" },
        { name: "计算机网络", level: 50, note: "入门" },
        { name: "软件工程实践", level: 55, note: "入门" }
      ]
    }
  ],

  timeline: [
    { date: "2024.09", title: "进入浙江工业大学", desc: "就读计算机科学与技术学院，开始系统学习计算机专业课程。" },
    { date: "2025", title: "把课堂代码变成作品", desc: "用 C / C++ 完成课程练习，逐步养成写注释、做记录、用 Git 管理的习惯。" },
    { date: "2026.11", title: "完成操作系统实验一", desc: "在 Windows 下用 Win32 API 做进程创建与描述实验，第一次认真梳理进程与句柄的关系。" },
    { date: "NOW", title: "搭建个人技术主页", desc: "把做过的东西整理成作品集，继续补全项目、笔记与实验记录。" }
  ]
};
