import { useEffect, useState } from 'react'
import './App.css'

type Locale = 'en' | 'zh'

type Project = {
  title: string
  tag: string
  summary: string
  stack: string[]
  href: string
  proof: string
  proofHref: string
}

type Signal = {
  value: string
  label: string
}

type Offer = {
  title: string
  price: string
  summary: string
  details: string[]
  href: string
}

type Content = {
  meta: {
    title: string
    description: string
  }
  nav: {
    services: string
    work: string
    process: string
    github: string
  }
  profile: {
    name: string
    role: string
    headline: string
    location: string
    email: string
    github: string
    audit: string
  }
  terminal: string[]
  actions: {
    primary: string
    contact: string
  }
  signals: Signal[]
  intro: {
    title: string
    body: string
  }
  services: {
    eyebrow: string
    title: string
    cta: string
  }
  offers: Offer[]
  work: {
    eyebrow: string
    title: string
  }
  projects: Project[]
  process: {
    eyebrow: string
    title: string
    steps: string[]
  }
  footer: {
    note: string
  }
}

const profileLinks = {
  email: '1930668092@qq.com',
  github: 'https://github.com/aolingge',
  audit: 'https://github.com/aolingge/agent-secret-guard/blob/main/docs/ai-agent-repo-safety-audit.md',
}

const content: Record<Locale, Content> = {
  en: {
    meta: {
      title: 'Aolingge | Language Learning & AI Developer Tools',
      description:
        "Aolingge's bilingual portfolio of language-learning apps, German study resources, AI courses, and local-first developer tools for AI-agent workflows.",
    },
    nav: {
      services: 'Services',
      work: 'Work',
      process: 'Process',
      github: 'GitHub',
    },
    profile: {
      name: 'Aolingge',
      role: 'Language Learning & Developer Tools',
      headline:
        'Building language-learning apps, practical AI courses, and local-first tools for AI-agent workflows.',
      location: 'Chongqing University · China',
      email: profileLinks.email,
      github: profileLinks.github,
      audit: profileLinks.audit,
    },
    terminal: [
      '$ npx agent-secret-guard scan .',
      'high-risk examples: 0',
      '$ npm run build',
      'portfolio proof ready',
    ],
    actions: {
      primary: 'Review services',
      contact: 'Contact',
    },
    signals: [
      { value: 'LANG', label: 'Language-learning apps, from bilingual subtitles and German captions to A1–C1 study maps' },
      { value: 'AI', label: 'An introduction to AI in Chinese: interactive courses, a PDF textbook and annotated notebooks' },
      { value: 'OSS', label: 'Local-first developer tools for repo safety, MCP configs and release evidence' },
    ],
    intro: {
      title: 'Language learning and AI tools, built to be used.',
      body:
        'I build apps and study resources for learning languages, from bilingual video subtitles to German learning maps, plus local-first scanners, repo doctors and workflow kits for developers shipping with coding agents and MCP servers.',
    },
    services: {
      eyebrow: 'Services',
      title: 'Launch-readiness help',
      cta: 'View details',
    },
    offers: [
      {
        title: 'AI Agent Repo Safety Audit',
        price: 'from $49',
        summary:
          'A focused Markdown report for AI agent, MCP, GitHub Actions, and local automation repositories before launch.',
        details: ['MCP args', 'agent instructions', 'browser profiles', 'CI permissions'],
        href: profileLinks.audit,
      },
      {
        title: 'Fix PR',
        price: 'from $299',
        summary:
          'A scoped pull request that moves risky examples toward safer config, docs, and workflow defaults.',
        details: ['env templates', 'workflow permissions', 'safe docs copy', 'release checklist'],
        href: 'https://github.com/aolingge/agent-secret-guard/blob/main/docs/sample-audit-report.md',
      },
    ],
    work: {
      eyebrow: 'Selected Work',
      title: 'Projects with practical value',
    },
    projects: [
      {
        title: 'YT Dual Subs',
        tag: 'Language Learning',
        summary:
          'Bilingual subtitles for YouTube and Bilibili with word highlighting, hover lookup, sentence replay, saved phrases and subtitle export.',
        stack: ['Browser Extension', 'JavaScript', 'YouTube · Bilibili'],
        href: 'https://github.com/aolingge/yt-dual-subs',
        proof: 'Install',
        proofHref: 'https://github.com/aolingge/yt-dual-subs#install',
      },
      {
        title: 'DeutschOverlay',
        tag: 'German Captions',
        summary:
          'A Windows 11 overlay that turns German speech into live captions and translates English or Chinese audio into German, with a local offline mode.',
        stack: ['Python', 'Windows 11', 'Speech'],
        href: 'https://github.com/aolingge/DeutschOverlay',
        proof: 'Download & setup',
        proofHref: 'https://github.com/aolingge/DeutschOverlay#下载与安装',
      },
      {
        title: 'deutsch-lernen',
        tag: 'German Study Map',
        summary:
          'A1–C1 German study routes, exam preparation and everyday-German resources for Chinese speakers, with a filterable online resource hub.',
        stack: ['Astro', 'Web', 'A1–C1'],
        href: 'https://github.com/aolingge/deutsch-lernen',
        proof: 'Study routes',
        proofHref: 'https://github.com/aolingge/deutsch-lernen/blob/main/docs/README.md',
      },
      {
        title: 'deutschcode',
        tag: 'AI Course',
        summary:
          'An introduction to AI in Chinese: 29 interactive lessons, a 224-page PDF textbook and 59 annotated lab notebooks that run locally.',
        stack: ['Jupyter', 'Python', '中文教材'],
        href: 'https://github.com/aolingge/deutschcode',
        proof: 'Course guide',
        proofHref: 'https://github.com/aolingge/deutschcode#readme',
      },
      {
        title: 'qingjian-german',
        tag: 'German Input Method',
        summary:
          'A fork of the Qingjian input method that adds Chinese–German definitions, CEFR vocabulary levels and glossary build tools.',
        stack: ['Rust', 'Fork', 'Glossary'],
        href: 'https://github.com/aolingge/qingjian-german',
        proof: 'German extension',
        proofHref: 'https://github.com/aolingge/qingjian-german/blob/german/german/README.md',
      },
      {
        title: 'Agent Secret Guard',
        tag: 'Security Automation',
        summary:
          'A 5-minute scanner for AI-agent repos, MCP configs, local automation notes, and risky GitHub Actions permissions.',
        stack: ['TypeScript', 'CLI', 'GitHub Action'],
        href: 'https://github.com/aolingge/agent-secret-guard',
        proof: 'Run scan',
        proofHref: 'https://github.com/aolingge/agent-secret-guard#quick-start',
      },
      {
        title: 'MCP Config Doctor',
        tag: 'MCP Reliability',
        summary:
          'A local doctor for MCP config files that catches path, transport, command, and environment problems before a client fails.',
        stack: ['Node.js', 'MCP', 'Diagnostics'],
        href: 'https://github.com/aolingge/mcp-config-doctor',
        proof: 'Config paths',
        proofHref: 'https://github.com/aolingge/mcp-config-doctor/blob/main/docs/config-paths.md',
      },
      {
        title: 'Agent Reliability Kit',
        tag: 'Release Readiness',
        summary:
          'One report for AI-agent repo readiness, README quality, CI evidence, secret risk, MCP hygiene, and release proof.',
        stack: ['TypeScript', 'CI', 'Reports'],
        href: 'https://github.com/aolingge/agent-reliability-kit',
        proof: 'Readiness scan',
        proofHref: 'https://github.com/aolingge/agent-reliability-kit#readme',
      },
      {
        title: 'Agent Run Trace Pack',
        tag: 'Agent Audit Trail',
        summary:
          'Wraps a local coding-agent command to record redacted output, exit status and Git state, then produces JSON, Markdown and HTML reports for review.',
        stack: ['TypeScript', 'CLI', 'Reports'],
        href: 'https://github.com/aolingge/agent-run-trace-pack',
        proof: 'Quick start',
        proofHref: 'https://github.com/aolingge/agent-run-trace-pack#quick-start',
      },
      {
        title: 'Agent Secret Guard Action',
        tag: 'GitHub Action',
        summary:
          'A versioned GitHub Actions wrapper for Agent Secret Guard with configurable scan paths, severity thresholds and text, JSON or SARIF output.',
        stack: ['JavaScript', 'GitHub Actions', 'SARIF'],
        href: 'https://github.com/aolingge/agent-secret-guard-action',
        proof: 'Workflow example',
        proofHref: 'https://github.com/aolingge/agent-secret-guard-action#quick-start',
      },
      {
        title: 'feiyu-assistant',
        tag: 'Assistant Plugin',
        summary:
          'A Bilibili assistant plugin for DSH that gathers video material and subtitles, keeps personal notes and previews account actions before they run.',
        stack: ['JavaScript', 'DSH Plugin', 'Bilibili'],
        href: 'https://github.com/aolingge/feiyu-assistant',
        proof: 'README',
        proofHref: 'https://github.com/aolingge/feiyu-assistant#readme',
      },
    ],
    process: {
      eyebrow: 'Process',
      title: 'A maintainable open source loop',
      steps: [
        'Define the smallest useful outcome',
        'Ship with readable docs and scripts',
        'Verify with build, lint, test, and browser checks',
        'Make contribution and security paths obvious',
      ],
    },
    footer: {
      note: 'MIT licensed portfolio template and personal workbench.',
    },
  },
  zh: {
    meta: {
      title: 'Aolingge | 语言学习与 AI 开发工具',
      description: 'Aolingge 的双语作品集：展示语言学习应用、德语学习资源、中文 AI 课程和面向 AI Agent 工作流的本地优先开发工具。',
    },
    nav: {
      services: '服务',
      work: '项目',
      process: '流程',
      github: 'GitHub',
    },
    profile: {
      name: 'Aolingge',
      role: '语言学习与开发工具',
      headline: '做语言学习应用、实用的 AI 课程，以及面向 AI Agent 工作流的本地优先工具。',
      location: '重庆大学 · 中国',
      email: profileLinks.email,
      github: profileLinks.github,
      audit: profileLinks.audit,
    },
    terminal: [
      '$ npx agent-secret-guard scan .',
      '高风险示例: 0',
      '$ npm run build',
      '作品证据已就绪',
    ],
    actions: {
      primary: '查看服务',
      contact: '联系我',
    },
    signals: [
      { value: 'LANG', label: '从双语字幕、德语实时字幕到 A1–C1 学习路线的语言学习应用' },
      { value: 'AI', label: '中文人工智能导论：交互式课程、PDF 教材和带详细注释的实验副本' },
      { value: 'OSS', label: '面向仓库安全、MCP 配置和发布证据的本地优先开发工具' },
    ],
    intro: {
      title: '语言学习与 AI 工具，做出来就要能用。',
      body:
        '我做语言学习应用和学习资料：从双语视频字幕到德语学习路线图；也做面向开发者的本地优先工具：检查 AI Agent 仓库、MCP 配置和发布证据。',
    },
    services: {
      eyebrow: 'Services',
      title: '发布前检查与修复',
      cta: '查看详情',
    },
    offers: [
      {
        title: 'AI Agent 仓库安全审计',
        price: 'from $49',
        summary:
          '面向 AI Agent、MCP、GitHub Actions 和本地自动化仓库的发布前 Markdown 风险报告。',
        details: ['MCP 参数', 'Agent 指令', '浏览器 profile', 'CI 权限'],
        href: profileLinks.audit,
      },
      {
        title: 'Fix PR',
        price: 'from $299',
        summary: '提交一个范围明确的修复 PR，把高风险示例改成更安全的配置、文档和 workflow 默认值。',
        details: ['env 模板', 'workflow 权限', '安全文档', '发布清单'],
        href: 'https://github.com/aolingge/agent-secret-guard/blob/main/docs/sample-audit-report.md',
      },
    ],
    work: {
      eyebrow: 'Selected Work',
      title: '有实际使用价值的项目',
    },
    projects: [
      {
        title: 'YT Dual Subs',
        tag: '语言学习',
        summary: '在 YouTube 和 Bilibili 上同时显示原文与译文，支持单词高亮、悬停查词、难句重播、表达收藏和字幕导出。',
        stack: ['浏览器扩展', 'JavaScript', 'YouTube · Bilibili'],
        href: 'https://github.com/aolingge/yt-dual-subs',
        proof: '安装',
        proofHref: 'https://github.com/aolingge/yt-dual-subs#install',
      },
      {
        title: 'DeutschOverlay',
        tag: '德语字幕',
        summary: '在 Windows 11 上为电脑播放声显示德语实时字幕，支持德语原文以及英语/中文翻译成德语，可离线使用本地模式。',
        stack: ['Python', 'Windows 11', '语音'],
        href: 'https://github.com/aolingge/DeutschOverlay',
        proof: '下载与设置',
        proofHref: 'https://github.com/aolingge/DeutschOverlay#下载与安装',
      },
      {
        title: 'deutsch-lernen',
        tag: '德语学习地图',
        summary: '面向中文学习者的 A1–C1 德语学习路线、考试准备与德国生活资源，配套可筛选的在线资源站。',
        stack: ['Astro', 'Web', 'A1–C1'],
        href: 'https://github.com/aolingge/deutsch-lernen',
        proof: '学习路线',
        proofHref: 'https://github.com/aolingge/deutsch-lernen/blob/main/docs/README.md',
      },
      {
        title: 'deutschcode',
        tag: 'AI 课程',
        summary: '中文人工智能导论学习项目：29 堂交互式课程、224 页 PDF 教材和 59 份带详细中文注释的实验副本。',
        stack: ['Jupyter', 'Python', '中文教材'],
        href: 'https://github.com/aolingge/deutschcode',
        proof: '使用手册',
        proofHref: 'https://github.com/aolingge/deutschcode#readme',
      },
      {
        title: 'qingjian-german',
        tag: '德语输入法',
        summary: '基于青简输入法的德语扩展 fork：汉德释义、CEFR 词汇等级、词库生成工具，以及构建与验证文档。',
        stack: ['Rust', 'Fork', '词库'],
        href: 'https://github.com/aolingge/qingjian-german',
        proof: '德语扩展',
        proofHref: 'https://github.com/aolingge/qingjian-german/blob/german/german/README.md',
      },
      {
        title: 'Agent Secret Guard',
        tag: '安全自动化',
        summary: '5 分钟扫描 AI Agent 仓库、MCP 配置、本地自动化笔记和 GitHub Actions 权限风险。',
        stack: ['TypeScript', 'CLI', 'GitHub Action'],
        href: 'https://github.com/aolingge/agent-secret-guard',
        proof: '快速扫描',
        proofHref: 'https://github.com/aolingge/agent-secret-guard#quick-start',
      },
      {
        title: 'MCP Config Doctor',
        tag: 'MCP 可靠性',
        summary: '在 AI 客户端连接失败前，检查 MCP 配置里的路径、transport、命令和环境变量问题。',
        stack: ['Node.js', 'MCP', '诊断'],
        href: 'https://github.com/aolingge/mcp-config-doctor',
        proof: '配置路径',
        proofHref: 'https://github.com/aolingge/mcp-config-doctor/blob/main/docs/config-paths.md',
      },
      {
        title: 'Agent Reliability Kit',
        tag: '发布准备度',
        summary: '为 AI Agent 仓库生成 readiness、README、CI、secret、MCP 和 release proof 报告。',
        stack: ['TypeScript', 'CI', '报告'],
        href: 'https://github.com/aolingge/agent-reliability-kit',
        proof: '准备度扫描',
        proofHref: 'https://github.com/aolingge/agent-reliability-kit#readme',
      },
      {
        title: 'Agent Run Trace Pack',
        tag: 'Agent 执行记录',
        summary: '包装本地编码 Agent 命令，记录脱敏输出、退出状态与 Git 状态，并生成便于审查的 JSON、Markdown 和 HTML 报告。',
        stack: ['TypeScript', 'CLI', '报告'],
        href: 'https://github.com/aolingge/agent-run-trace-pack',
        proof: '快速开始',
        proofHref: 'https://github.com/aolingge/agent-run-trace-pack#quick-start',
      },
      {
        title: 'Agent Secret Guard Action',
        tag: 'GitHub Action',
        summary: '把 Agent Secret Guard 接入 GitHub Actions 的版本化封装，支持配置扫描路径、严重度阈值以及文本、JSON、SARIF 输出。',
        stack: ['JavaScript', 'GitHub Actions', 'SARIF'],
        href: 'https://github.com/aolingge/agent-secret-guard-action',
        proof: '工作流示例',
        proofHref: 'https://github.com/aolingge/agent-secret-guard-action#quick-start',
      },
      {
        title: 'feiyu-assistant',
        tag: '助手插件',
        summary: 'DSH 的 B 站助手插件：汇总视频资料与字幕、保存个人记录，账号写操作先预览再确认执行。',
        stack: ['JavaScript', 'DSH 插件', 'Bilibili'],
        href: 'https://github.com/aolingge/feiyu-assistant',
        proof: '项目说明',
        proofHref: 'https://github.com/aolingge/feiyu-assistant#readme',
      },
    ],
    process: {
      eyebrow: 'Process',
      title: '可维护的开源交付循环',
      steps: ['定义最小可用结果', '配套清晰文档和脚本', '用 build、lint、test 和浏览器检查验证', '把贡献和安全入口放清楚'],
    },
    footer: {
      note: 'MIT 许可的作品集模板和个人公开工作台。',
    },
  },
}

const localeStorageKey = 'open-source-portfolio.locale'

function readLocale(): Locale {
  try {
    return window.localStorage.getItem(localeStorageKey) === 'zh' ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

function App() {
  const [locale, setLocale] = useState<Locale>(readLocale)
  const t = content[locale]

  function toggleLocale() {
    const nextLocale: Locale = locale === 'en' ? 'zh' : 'en'
    setLocale(nextLocale)
    try {
      window.localStorage.setItem(localeStorageKey, nextLocale)
    } catch {
      // Storage can be disabled or full; switching still works for this visit.
    }
  }

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.meta.description)
  }, [locale, t.meta.description, t.meta.title])

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media" aria-hidden="true">
          <div className="terminal">
            <div className="terminal__bar">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="terminal__body">
              {t.terminal.map((line, index) => (
                <p className={index % 2 === 1 ? 'ok' : undefined} key={line}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>

        <nav className="nav" aria-label="Primary navigation">
          <a href="#services">{t.nav.services}</a>
          <a href="#work">{t.nav.work}</a>
          <a href="#process">{t.nav.process}</a>
          <a href={t.profile.github}>{t.nav.github}</a>
          <button
            type="button"
            className="language-toggle"
            onClick={toggleLocale}
            aria-label={locale === 'en' ? '中文 (Switch to Chinese)' : 'EN（切换到英文）'}
          >
            {locale === 'en' ? '中文' : 'EN'}
          </button>
        </nav>

        <div className="hero__content">
          <p className="eyebrow">{t.profile.role}</p>
          <h1 id="hero-title">{t.profile.name}</h1>
          <p className="hero__lead">{t.profile.headline}</p>
          <div className="hero__actions" aria-label="Profile actions">
            <a className="button button--primary" href="#services">
              {t.actions.primary}
            </a>
            <a className="button button--ghost" href={`mailto:${t.profile.email}`}>
              {t.actions.contact}
            </a>
          </div>
        </div>
      </section>

      <section className="signals" aria-label="Profile signals">
        {t.signals.map((signal) => (
          <article key={signal.value}>
            <strong>{signal.value}</strong>
            <span>{signal.label}</span>
          </article>
        ))}
      </section>

      <section className="intro" aria-labelledby="intro-title">
        <div>
          <p className="eyebrow">{t.profile.location}</p>
          <h2 id="intro-title">{t.intro.title}</h2>
        </div>
        <p>{t.intro.body}</p>
      </section>

      <section className="services" id="services" aria-labelledby="services-title">
        <div className="section-heading">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 id="services-title">{t.services.title}</h2>
        </div>

        <div className="offer-list">
          {t.offers.map((offer) => (
            <article className="offer" key={offer.title}>
              <div>
                <p>{offer.price}</p>
                <h3>{offer.title}</h3>
                <span>{offer.summary}</span>
              </div>
              <ul aria-label={`${offer.title} scope`}>
                {offer.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <a
                className="button button--ghost"
                href={offer.href}
                aria-label={`${t.services.cta}${locale === 'en' ? ': ' : '：'}${offer.title}`}
              >
                {t.services.cta}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="work" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <p className="eyebrow">{t.work.eyebrow}</p>
          <h2 id="work-title">{t.work.title}</h2>
        </div>

        <div className="project-list">
          {t.projects.map((project, index) => (
            <article className="project" key={project.title}>
              <a className="project__main" href={project.href}>
                <span className="project__index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p>{project.tag}</p>
                  <h3>{project.title}</h3>
                  <span>{project.summary}</span>
                </div>
              </a>
              <div className="project__meta">
                <ul aria-label={`${project.title} stack`}>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="project__proof" href={project.proofHref}>
                  {project.proof}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process" id="process" aria-labelledby="process-title">
        <div className="section-heading">
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 id="process-title">{t.process.title}</h2>
        </div>

        <ol>
          {t.process.steps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <footer>
        <span>{t.footer.note}</span>
        <a href={t.profile.github}>github.com/aolingge</a>
      </footer>
    </main>
  )
}

export default App
