export const RECENT_DAYS = 7

const historicalGroups = [
  {
    source: 'X',
    tagClass: 's-x',
    status: 'curated',
    keyword: 'Codex · X 人工精选',
    notice: '人工挑选适合新手的 Codex 更新、教程与实战，按精选顺序展示。',
    moreHref: 'https://x.com/search?q=Codex%20lang%3Azh&src=typed_query&f=top',
    items: [
      {
        title: 'Codex Day 25：Pro 额度翻倍，Pro 200 不再下调',
        author: 'Tibo（@thsottiaux）',
        avatar: '/images/authors/thsottiaux.jpg',
        meta: 'X 原帖 · 2026-10-30 · 人工精选',
        href: 'https://x.com/thsottiaux/status/2115850175868727621'
      },
      {
        title: '用 GPT-6.3 Astra 复原圆明园的完整工作流',
        author: '数字生命卡兹克（@Khazix0918）',
        avatar: '/images/authors/khazix0918.jpg',
        meta: 'X 原帖 · 2026-12-18 · 人工精选',
        href: 'https://x.com/Khazix0918/status/2133770464149623120'
      },
      {
        title: '从零用上 GPT-6.3 Astra：ChatGPT 和 Codex 视频教程',
        author: '大表哥（@holdonyourrope）',
        avatar: '/images/authors/holdonyourrope.jpg',
        meta: 'X 原帖 · 2026-12-21 · 人工精选',
        href: 'https://x.com/holdonyourrope/status/2134851407446761646'
      }
    ]
  },
  {
    source: 'GitHub',
    tagClass: 's-github',
    keyword: 'codex 案例',
    moreHref: 'https://github.com/search?q=openai+codex&type=repositories&s=updated&o=desc',
    items: [
      {
        title: 'xianyu110/gpt-codex：写给 Codex 小白用户的完整教程',
        author: 'xianyu110',
        avatar: 'https://github.com/xianyu110.png?size=64',
        meta: 'GitHub · 中文教程',
        href: 'https://github.com/xianyu110/gpt-codex'
      },
      {
        title: 'Ivesfsy/Codex：云原生 Codex CLI 快速入门指南',
        author: 'Ivesfsy',
        avatar: 'https://github.com/Ivesfsy.png?size=64',
        meta: 'GitHub · Codex CLI 教程',
        href: 'https://github.com/Ivesfsy/Codex'
      },
      {
        title: '歸藏 Game Skill：用 Codex 制作浏览器 3D 动作游戏',
        author: 'op7418',
        avatar: 'https://github.com/op7418.png?size=64',
        meta: 'GitHub · 游戏开发',
        href: 'https://github.com/op7418/guizang-game-skill'
      }
    ]
  },
  {
    source: 'B站',
    tagClass: 's-bilibili',
    keyword: 'codex',
    moreHref: 'https://search.bilibili.com/all?keyword=codex&from_source=web_search&spm_id_from=333.788&search_source=5&order=stow',
    items: [
      {
        title: 'Codex (APP) 保姆级全攻略，海量实战教程，一期精通 Codex',
        author: '技术爬爬虾',
        meta: 'B站视频 · 人工精选',
        href: 'https://www.bilibili.com/video/BV1Kk9kBAEJv/'
      },
      {
        title: '全网最全！40 分钟全面掌握 Codex【附完整文档】',
        author: '秋芝2046',
        meta: 'B站视频 · 人工精选',
        href: 'https://www.bilibili.com/video/BV1Zgud6LEoh/?spm_id_from=333.337.search-card.all.click'
      },
      {
        title: 'Codex APP 保姆级使用教程，实战项目全流程讲解',
        author: 'AI随风随风',
        meta: 'B站视频 · 人工精选',
        href: 'https://www.bilibili.com/cheese/play/ss442362500?csource=private_space_class_null&spm_id_from=333.1387.0.0'
      }
    ]
  },
  {
    source: 'Reddit',
    tagClass: 's-reddit',
    keyword: 'Codex · 历史精选',
    moreHref: 'https://www.reddit.com/r/codex/search/?q=build%20OR%20case&restrict_sr=1&sort=new',
    items: [
      {
        title: 'Reddit：你目前用 Codex 做出了什么？',
        author: 'r/codex 社区',
        meta: 'Reddit · 人工精选',
        href: 'https://www.reddit.com/r/codex/comments/1tcgyu7/what_have_you_built_so_far_using_codex/'
      },
      {
        title: 'Reddit：你用 Codex 做过最大的项目是什么？',
        author: 'r/codex 社区',
        meta: 'Reddit · 人工精选',
        href: 'https://www.reddit.com/r/codex/comments/1sx8dg4/what_is_the_biggest_thing_you_build_with_codex/'
      },
      {
        title: 'Reddit：OpenAI 将从 ChatGPT 登录方式中移除 GPT-5.2 和 GPT-5.3-Codex',
        author: 'r/codex 社区',
        meta: 'Reddit · 人工精选',
        href: 'https://www.reddit.com/r/codex/comments/1tp8ujz/openai_is_removing_gpt52_and_gpt53codex_from/'
      }
    ]
  },
  {
    source: 'YouTube',
    tagClass: 's-youtube',
    keyword: 'codex 案例',
    moreHref: 'https://www.youtube.com/results?search_query=codex+%E6%A1%88%E4%BE%8B',
    items: [
      {
        title: 'Codex 新手教程：完整入门课程',
        author: 'YouTube 创作者',
        meta: 'YouTube · 人工精选',
        href: 'https://www.youtube.com/watch?v=KXIdYEdOPys'
      },
      {
        title: '一小时掌握 Codex：评论分析、Skill 和自动化',
        author: 'YouTube 创作者',
        meta: 'YouTube · 人工精选',
        href: 'https://www.youtube.com/watch?v=3TdD8Qv5Tk8'
      },
      {
        title: 'OpenAI：Codex 电脑操作功能的多任务演示',
        author: 'OpenAI',
        meta: 'YouTube · 官方演示',
        href: 'https://www.youtube.com/watch?v=D_FCYsshMI4'
      }
    ]
  }
]

export function getFallbackHotGroups(now = Date.now()) {
  return historicalGroups.map((group) => group.status === 'curated'
    ? { ...group, items: group.items.map((item) => ({ ...item })) }
    : ({
    ...group,
    status: 'fallback',
    reason: 'source-error',
    keyword: 'Codex · 历史精选',
    notice: '来源暂时无法访问，以下为历史精选，未计入本周热度。',
    moreHref: group.moreHref,
    items: group.items.map((item) => ({ ...item, meta: `${item.meta.replace(/ · (人工精选|历史精选)/g, '')} · 历史精选` }))
  }))
}

export function isRecent(value, now = Date.now()) {
  const timestamp = typeof value === 'number' ? value : Date.parse(value)
  return Number.isFinite(timestamp) && timestamp <= now && timestamp >= now - RECENT_DAYS * 86400000
}

export function safeHref(value) {
  try { return new URL(value).protocol === 'https:' } catch { return false }
}

export function mergeHotGroups(groups, now = Date.now()) {
  const bySource = new Map((Array.isArray(groups) ? groups : []).filter(Boolean).map((group) => [group.source, group]))
  return getFallbackHotGroups(now).map((fallback) => {
    // The editorial selection is authoritative, including with an old API/CDN payload.
    if (fallback.status === 'curated') return fallback
    const group = bySource.get(fallback.source)
    if (!group || group.status !== 'live' || !Array.isArray(group.items)) return withFallbackReason(fallback, group?.reason)
    const items = group.items.filter((item) => item
      && typeof item.title === 'string' && /[\u3400-\u9fff]/.test(item.title)
      && typeof item.meta === 'string' && safeHref(item.href) && isRecent(item.publishedAt, now)
      && (item.author === undefined || typeof item.author === 'string')).slice(0, 3)
    if (fallback.source === 'GitHub') {
      const pinned = fallback.items[2]
      const recent = items.filter(item => item.href.toLowerCase().replace(/\/$/, '') !== pinned.href).slice(0, 2)
      if (!recent.length) return withFallbackReason(fallback, 'no-content')
      const fill = fallback.items.slice(0, 2).filter(item => !recent.some(post => post.href === item.href))
      return { ...fallback, status: 'live', reason: '', keyword: 'Codex 中文项目 · 近期更新与人工精选',
        notice: '', items: [...recent, ...fill.slice(0, 2 - recent.length),
          { ...pinned, meta: pinned.meta.replace('历史精选', '人工精选') }] }
    }
    if (!items.length) return withFallbackReason(fallback, 'no-content')
    return { ...fallback, status: 'live', reason: '', keyword: typeof group.keyword === 'string' ? group.keyword : 'Codex · 最近 7 天',
      moreHref: safeHref(group.moreHref) ? group.moreHref : fallback.moreHref, notice: '', items }
  })
}

function withFallbackReason(fallback, reason) {
  const notices = {
    'no-content': '最近 7 天没有符合筛选条件的内容',
    'missing-config': '实时来源尚未配置',
    'source-error': '来源暂时无法访问'
  }
  const value = Object.hasOwn(notices, reason) ? reason : 'source-error'
  return { ...fallback, reason: value, notice: `${notices[value]}，以下为历史精选，未计入本周热度。` }
}

// Bound the entire request, including JSON/body reading, and cancel its transport.
export async function fetchJsonWithTimeout(url, init = {}, timeoutMs = 3500) {
  const controller = new AbortController()
  let timer
  let onAbort
  const deadline = new Promise((_, reject) => {
    onAbort = () => {
      controller.abort()
      reject(new Error('Request timed out or cancelled'))
    }
    if (init.signal?.aborted) onAbort()
    else init.signal?.addEventListener('abort', onAbort, { once: true })
    timer = setTimeout(onAbort, timeoutMs)
  })
  try {
    return await Promise.race([
      (async () => {
        const response = await fetch(url, { ...init, signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
        return await response.json()
      })(),
      deadline
    ])
  } finally {
    clearTimeout(timer)
    init.signal?.removeEventListener('abort', onAbort)
  }
}
