export type Locale = "zh" | "en";

export const dictionary = {
  zh: {
    nav: {
      today: "今天",
      entries: "我的记录",
      insights: "洞察",
      settings: "设置",
    },
    home: {
      slogan1: "记录一分钟，",
      slogan2: "看见更长的自己。",
      cta: "开始今天的记录",
      noStreak: "还没有记录，今天开始第一次吧",
      streak: "已连续记录",
      streakUnit: "天",
      recentEntries: "查看最近的记录",
      privacy: "隐私与数据说明",
    },
    login: {
      title: "登录 MindMirror",
      email: "邮箱",
      password: "密码",
      submit: "登录",
      noAccount: "还没有账号？",
      signupLink: "去注册",
    },
    signup: {
      title: "创建账号",
      email: "邮箱",
      password: "密码",
      passwordHint: "至少 6 位字符",
      submit: "注册",
      haveAccount: "已经有账号了？",
      loginLink: "去登录",
    },
    today: {
      prompt: "今天发生了什么，感觉怎么样？",
      placeholder: "写点什么……不用完整，想到什么写什么就好",
      moodPrompt: "今天整体感觉如何？（可选）",
      moodOptions: ["很低落", "偏低", "一般", "还不错", "很好"],
      submitting: "AI 正在帮你整理…",
      submit: "完成今天的记录",
      writtenContent: "今天写的内容",
      aiSummary: "AI 的整理",
      aiFailed: "AI 整理暂时没有生成成功，不影响你今天的记录已经保存。",
      alreadyDone: "今天已经记录过了，明天再来吧",
    },
    entries: {
      title: "我的记录",
      empty: "还没有任何记录",
      writFirst: "去写第一篇",
    },
    entryDetail: {
      back: "返回",
      writtenContent: "当天写的内容",
      aiSummary: "AI 的整理",
    },
    settings: {
      title: "设置",
      account: "账号",
      signOut: "退出登录",
      dangerTitle: "危险操作",
      dangerDescription:
        "清空后，你所有的历史记录和 AI 整理结果都会被永久删除，且无法恢复。",
      dangerConfirm:
        "确定要清空所有记录吗？这个操作无法撤销，所有历史记录和 AI 整理结果都会被永久删除。",
      clearButton: "清空我的所有记录",
      clearing: "正在清空…",
    },
    privacy: {
      title: "隐私与数据说明",
      s1Title: "MindMirror 不是什么",
      s1Body:
        "MindMirror 不是 AI 聊天机器人，也不提供心理咨询或医疗建议。它只帮你客观整理每天写下的内容，不会给出诊断、评判或建议。如果你正在经历持续的情绪困扰，请寻求专业心理咨询师或医生的帮助。",
      s2Title: "我们收集什么数据",
      s2Body:
        "你的邮箱（用于登录）、你每天写下的记录内容、可选填写的心情等级，以及 AI 生成的整理结果。仅此而已，我们不会额外收集你的位置、设备信息或其他与产品无关的数据。",
      s3Title: "数据存放在哪里",
      s3Body:
        "所有数据存储在 Supabase 提供的数据库中，并设置了严格的访问规则：任何人（包括我们自己）都无法直接查看属于你的记录，只有你登录后的账号才能读取和修改自己的数据。",
      s4Title: "AI 整理是如何工作的",
      s4Body:
        "当你提交一条记录时，内容会被发送给 Google 提供的 Gemini API，用于生成当日的整理摘要和情绪关键词，处理完成后结果会存回你的账号下。这个过程是自动化的，目前产品里没有任何功能会把你写的内容展示给我们团队查看。",
      s5Title: "如何删除你的数据",
      s5BodyPrefix: "你可以随时在",
      s5BodyLink: "设置",
      s5BodySuffix: "页面清空自己的所有记录，这个操作会永久删除，无法恢复。",
      s6Title: "有问题？",
      s6Body: "如果你对数据处理方式有任何疑问，欢迎随时联系我们。",
    },
    insights: {
      title: "洞察",
      recordedDays: "已记录",
      recordedDaysUnit: "天",
      progressHint:
        "每周会自动生成一次情绪回顾，继续记录，很快就能看到你的第一份洞察",
      weekSuffix: "那一周",
      avgMood: "平均心情",
      basedOn: "基于",
      basedOnUnit: "天的记录",
      weekFailed: "这一周的整理暂时没有生成成功",
    },
  },
  en: {
    nav: {
      today: "Today",
      entries: "My Entries",
      insights: "Insights",
      settings: "Settings",
    },
    home: {
      slogan1: "One minute a day,",
      slogan2: "see more of yourself.",
      cta: "Start today's entry",
      noStreak: "No entries yet — start your first one today",
      streak: "Current streak:",
      streakUnit: "days",
      recentEntries: "View recent entries",
      privacy: "Privacy & Data",
    },
    login: {
      title: "Log in to MindMirror",
      email: "Email",
      password: "Password",
      submit: "Log in",
      noAccount: "Don't have an account?",
      signupLink: "Sign up",
    },
    signup: {
      title: "Create an account",
      email: "Email",
      password: "Password",
      passwordHint: "At least 6 characters",
      submit: "Sign up",
      haveAccount: "Already have an account?",
      loginLink: "Log in",
    },
    today: {
      prompt: "What happened today, and how are you feeling?",
      placeholder: "Write whatever comes to mind, no need to be complete",
      moodPrompt: "How's your mood overall today? (optional)",
      moodOptions: ["Very low", "Low", "Okay", "Good", "Great"],
      submitting: "AI is summarizing your entry…",
      submit: "Complete today's entry",
      writtenContent: "What you wrote today",
      aiSummary: "AI's summary",
      aiFailed:
        "AI summary couldn't be generated this time, but your entry is safely saved.",
      alreadyDone: "You've already recorded today — see you tomorrow",
    },
    entries: {
      title: "My Entries",
      empty: "No entries yet",
      writFirst: "Write your first one",
    },
    entryDetail: {
      back: "Back",
      writtenContent: "What you wrote that day",
      aiSummary: "AI's summary",
    },
    settings: {
      title: "Settings",
      account: "Account",
      signOut: "Sign out",
      dangerTitle: "Danger zone",
      dangerDescription:
        "Clearing your data permanently deletes all your entries and AI summaries. This cannot be undone.",
      dangerConfirm:
        "Are you sure you want to clear all entries? This cannot be undone — all entries and AI summaries will be permanently deleted.",
      clearButton: "Clear all my entries",
      clearing: "Clearing…",
    },
    privacy: {
      title: "Privacy & Data",
      s1Title: "What MindMirror is not",
      s1Body:
        "MindMirror is not an AI chatbot, and it does not provide mental health counseling or medical advice. It only helps you objectively organize what you write each day, without giving diagnoses, judgments, or advice. If you're experiencing ongoing emotional distress, please seek help from a licensed therapist or doctor.",
      s2Title: "What data we collect",
      s2Body:
        "Your email (for login), the entries you write each day, an optional mood rating, and the AI-generated summaries. That's it — we don't collect your location, device info, or anything unrelated to the product.",
      s3Title: "Where your data is stored",
      s3Body:
        "All data is stored in a Supabase database with strict access rules: no one, including us, can directly view your entries. Only your own logged-in account can read and modify your data.",
      s4Title: "How the AI summary works",
      s4Body:
        "When you submit an entry, its content is sent to Google's Gemini API to generate a daily summary and emotion keywords, and the result is saved back to your account. This process is fully automated — no feature in the product currently shows your written content to our team.",
      s5Title: "How to delete your data",
      s5BodyPrefix: "You can clear all your entries anytime on the",
      s5BodyLink: "Settings",
      s5BodySuffix: "page. This action is permanent and cannot be undone.",
      s6Title: "Questions?",
      s6Body: "If you have any questions about how your data is handled, feel free to reach out anytime.",
    },
    insights: {
      title: "Insights",
      recordedDays: "Recorded",
      recordedDaysUnit: "days",
      progressHint:
        "A weekly emotional recap is generated automatically. Keep recording and your first insight will appear soon.",
      weekSuffix: "",
      avgMood: "Avg. mood",
      basedOn: "Based on",
      basedOnUnit: "days of entries",
      weekFailed: "This week's summary couldn't be generated",
    },
  },
} as const;

export type Dictionary = (typeof dictionary)["zh"];