/**
 * LE_new - 每日热点资讯收集脚本 (完整版)
 * 按用户模板格式整理热点日报 + 选题建议
 */

// ==================== 题材建议配置 ====================

const CONTENT_TYPES = {
  '口播类': ['政策解读', '新闻评论', '观点输出', '热点分析'],
  '短剧剪辑': ['综艺cut', '影视剧片段', '短剧精彩片段'],
  '情感共鸣': ['社会话题', '情感故事', '引发讨论'],
  '科技测评': ['新品评测', '对比测评', '技术解析'],
  '干货科普': ['知识分享', '教程指南', '行业科普'],
  '深度解析': ['事件复盘', '背景分析', '行业深度'],
  '二创': ['配音', '剪辑', '改编', '吐槽'],
  '预告类': ['事件预告', '发布会预告', '节点提醒']
};

const TITLE_TEMPLATES = {
  'AI人工智能': [
    '🔥 {topic}来了！这次真的颠覆了',
    '⚠️ {topic}，行业要变天了？',
    '💡 {topic}到底有多强？看完你就懂了'
  ],
  '抖音热点': [
    '🎬 {topic}火了！据说看了都哭了',
    '⚡ {topic}刷屏了！你还没看？',
    '🔥 {topic}太绝了，看完不想划走'
  ],
  'B站热搜': [
    '🎬 {topic}在B站火了！弹幕炸裂',
    '⚡ {topic}太硬核了！UP主们都炸了',
    '🔥 {topic}刷屏B站！二创已经开始了'
  ],
  '微博热搜': [
    '📢 {topic}刷屏微博！评论区炸了',
    '🔥 {topic}冲上热搜，网友都在讨论',
    '👀 {topic}火了，你怎么看？'
  ],
  '国际热点': [
    '🌍 {topic}来了！这事儿不小',
    '⚠️ {topic}！必须关注一下',
    '📰 {topic}！看完心里有数了'
  ],
  '国内热点': [
    '🇨🇳 {topic}！这政策影响很大',
    '📢 {topic}官宣！评论区都在讨论',
    '💡 {topic}来了！看完你就懂了'
  ],
  '科技数码': [
    '💻 {topic}发布了！这配置太香了',
    '🤔 {topic}值得买吗？看完再决定',
    '⚡ {topic}来了，圈里要洗牌？'
  ],
  '本周大事预告': [
    '📅 {topic}来了！提前准备内容',
    '⚡ {topic}千万别错过！流量窗口',
    '🔥 {topic}要来了！你准备好了吗？'
  ],
  '视频号热点': [
    '🎬 {topic}在视频号火了！朋友圈都在转',
    '💡 {topic}！看完想转发给家人',
    '🔥 {topic}太有共鸣了！评论区哭了'
  ],
  '财经快讯': [
    '💰 {topic}！看完心里有数',
    '📊 {topic}来了！这数据很关键',
    '⚡ {topic}变了！这影响很大'
  ]
};

const INTERACTION_TEMPLATES = {
  'AI人工智能': '你对这个AI新技术怎么看？觉得好用吗？评论区聊聊👇',
  '科技数码': '你会买这个产品吗？觉得值不值？评论区投票！👇',
  '抖音热点': '你怎么看这个热点？评论区说说你的看法👇',
  '微博热搜': '这个话题你怎么看？评论区见！👇',
  'B站热点': 'B站的小伙伴们怎么看？评论区聊聊👇',
  '视频号热点': '你怎么看这个话题？转发给朋友一起聊聊👇',
  '国际热点': '这件事你怎么看？评论区说说👇',
  '国内热点': '这个政策对你有影响吗？评论区聊聊👇',
  '财经快讯': '你觉得这个数据怎么样？评论区聊聊👇'
};

const TIMING_RULES = {
  '突发': '⚡【紧急】今天必须发！流量窗口只有24小时',
  '热门': '🔥【热门】建议1-2天内发，热度持续中',
  '长效': '📅【长效】本周都可以发，有时间打磨内容'
};

const PLATFORM_ADVICE = {
  '抖音': '⚡ 抖音建议：短平快 + 情绪共鸣，15-30秒为主，黄金3秒钩子',
  'B站': '🎬 B站建议：可以深度解析 + 二创，1-3分钟，标题要有梗',
  '视频号': '📱 视频号建议：社会话题 + 干货科普，偏家庭/职场人群'
};

// ==================== 搜索配置 ====================

const SEARCH_CONFIG = {
  ai: {
    name: 'AI人工智能',
    icon: '🤖',
    queries: [
      'AI人工智能最新动态 今日 2024',
      'OpenAI GPT 发布 最新',
      'DeepSeek Claude AI 新闻',
      'AI技术突破 最新消息'
    ],
    suitable: ['口播类', '科技测评', '干货科普'],
    platforms: ['抖音', 'B站', '视频号'],
    subcategories: {
      '今日重磅': (items) => items.filter(i => 
        i.title.includes('发布') || 
        i.title.includes('突破') || 
        i.title.includes('首发') ||
        i.title.includes('定档')
      ).slice(0, 4),
      '其他亮点': (items) => items.filter(i => 
        i.title.includes('应用') || 
        i.title.includes('案例') ||
        i.title.includes('安全') ||
        i.title.includes('监管') ||
        i.title.includes('突破')
      ).slice(0, 3)
    }
  },
  douyin: {
    name: '抖音热点',
    icon: '🎵',
    queries: [
      '抖音热门话题 今日 热搜',
      '抖音爆款视频 播放量破亿',
      '抖音创作者 涨粉 热门',
      '抖音综艺 热度'
    ],
    suitable: ['短剧剪辑', '情感共鸣', '口播类'],
    platforms: ['抖音'],
    subcategories: {
      '现象级爆款': (items) => items.filter(i => 
        (i.snippet && i.snippet.includes('亿')) || 
        (i.snippet && i.snippet.includes('破')) ||
        (i.snippet && i.snippet.includes('爆款'))
      ).slice(0, 4),
      '热门赛道': (items) => items.slice(0, 3)
    }
  },
  bilibili: {
    name: 'B站热搜',
    icon: '📺',
    queries: [
      'B站热门 今日 科技',
      'B站热搜榜 UP主',
      '哔哩哔哩 热门视频',
      'B站播放量排行'
    ],
    suitable: ['深度解析', '二创', '科技测评'],
    platforms: ['B站'],
    subcategories: {
      '科技区': (items) => items.filter(i => 
        i.title.includes('AI') || 
        i.title.includes('科技') ||
        i.title.includes('DeepSeek') ||
        i.title.includes('Claude') ||
        (i.snippet && (i.snippet.includes('科技') || i.snippet.includes('AI')))
      ).slice(0, 3),
      '影视娱乐': (items) => items.filter(i => 
        i.title.includes('影视') || 
        i.title.includes('动漫') ||
        i.title.includes('周杰伦') ||
        i.title.includes('综艺') ||
        (i.snippet && (i.snippet.includes('影视') || i.snippet.includes('综艺')))
      ).slice(0, 3)
    }
  },
  weibo: {
    name: '微博热搜',
    icon: '📱',
    queries: [
      '微博热搜榜 今日 排名',
      '微博文娱榜热搜',
      '微博社会热点 阅读量',
      '微博明星 动态'
    ],
    suitable: ['口播类', '情感共鸣', '短剧剪辑'],
    platforms: ['抖音', '视频号'],
    subcategories: {
      '今日榜首': (items) => items.slice(0, 4),
      '娱乐动态': (items) => items.filter(i => 
        i.title.includes('明星') || 
        i.title.includes('官宣') ||
        (i.snippet && (i.snippet.includes('恋情') || i.snippet.includes('结婚')))
      ).slice(0, 3)
    }
  },
  international: {
    name: '国际热点',
    icon: '🌍',
    queries: [
      '国际新闻 今日 重大',
      '国际政治 热点 军事',
      '地缘冲突 最新 动态',
      '全球经济 油价 股市'
    ],
    suitable: ['口播类', '深度解析', '干货科普'],
    platforms: ['抖音', 'B站', '视频号'],
    subcategories: {
      '重点关注': (items) => items.filter(i => 
        i.title.includes('冲突') || 
        i.title.includes('谈判') ||
        i.title.includes('战争') ||
        (i.snippet && i.snippet.includes('军事'))
      ).slice(0, 3),
      '其他动态': (items) => items.slice(0, 2)
    }
  },
  domestic: {
    name: '国内热点',
    icon: '🇨🇳',
    queries: [
      '国内新闻 今日 政策',
      '中国经济 动态 发展',
      '民生新闻 热点 社会',
      '政策大事 国债 发射'
    ],
    suitable: ['口播类', '情感共鸣', '干货科普'],
    platforms: ['抖音', '视频号'],
    subcategories: {
      '政策大事': (items) => items.filter(i => 
        i.title.includes('政策') || 
        i.title.includes('国债') ||
        i.title.includes('发射') ||
        i.title.includes('获批')
      ).slice(0, 4),
      '民生新闻': (items) => items.filter(i => 
        i.title.includes('民生') || 
        i.title.includes('养老') ||
        i.title.includes('教育') ||
        (i.snippet && i.snippet.includes('医疗'))
      ).slice(0, 3)
    }
  },
  tech: {
    name: '科技数码',
    icon: '💻',
    queries: [
      '科技数码新闻 最新 发布',
      '手机新品 发布 评测',
      'AI应用 案例 平台',
      '英伟达 华为 小米 动态'
    ],
    suitable: ['科技测评', '口播类', '干货科普'],
    platforms: ['B站', '抖音'],
    subcategories: {
      '行业动态': (items) => items.filter(i => 
        i.title.includes('英伟达') || 
        i.title.includes('华为') ||
        i.title.includes('小米') ||
        i.title.includes('苹果') ||
        (i.snippet && i.snippet.includes('价格'))
      ).slice(0, 3),
      'AI应用': (items) => items.filter(i => 
        i.title.includes('百炼') || 
        i.title.includes('大模型') ||
        i.title.includes('MCP') ||
        (i.snippet && i.snippet.includes('知识库'))
      ).slice(0, 2)
    }
  },
  calendar: {
    name: '本周大事预告',
    icon: '📅',
    queries: [
      '本周重要事件 发布会',
      '近期大事 预告 节日',
      '即将发布 新品 活动',
      '下周大事 重要节点'
    ],
    suitable: ['预告类', '口播类', '干货科普'],
    platforms: ['抖音', 'B站', '视频号'],
    timing: '长效',
    subcategories: {
      '重点事件': (items) => items.slice(0, 4),
      '值得关注': (items) => items.slice(4, 7)
    }
  },
  videoAccount: {
    name: '视频号热点',
    icon: '📹',
    queries: [
      '视频号热门 今日 推荐',
      '微信视频号 热搜 播放量',
      '视频号短剧 评分 推荐',
      '视频号创作者 涨粉 案例'
    ],
    suitable: ['短剧剪辑', '情感共鸣', '干货科普'],
    platforms: ['视频号'],
    subcategories: {
      '短剧推荐': (items) => items.filter(i => 
        i.title.includes('短剧') || 
        (i.snippet && (i.snippet.includes('评分') || i.snippet.includes('甜宠')))
      ).slice(0, 4),
      '热门题材': (items) => items.filter(i => 
        i.title.includes('Vlog') || 
        i.title.includes('搞笑') ||
        (i.snippet && (i.snippet.includes('涨粉') || i.snippet.includes('挑战')))
      ).slice(0, 3)
    }
  },
  finance: {
    name: '财经快讯',
    icon: '💰',
    queries: [
      '金价实时 今日 黄金价格',
      '猪肉价格 今日 行情',
      '油价最新 股市行情',
      '周大福 老凤祥 金价'
    ],
    suitable: ['口播类', '干货科普'],
    platforms: ['抖音', '视频号'],
    format: 'finance'
  }
};

// ==================== 搜索函数 ====================

async function search(query) {
  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.TAVILY_API_KEY || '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'}`
      },
      body: JSON.stringify({
        query,
        search_depth: 'basic',
        max_results: 5,
        include_answer: false
      })
    });
    
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error(`搜索失败: ${query}`, error.message);
    return [];
  }
}

async function searchCategory(config) {
  const allResults = [];
  
  for (const query of config.queries) {
    const results = await search(query);
    allResults.push(...results);
  }
  
  // 去重
  const uniqueResults = allResults.filter((item, index) => 
    allResults.findIndex(i => i.title === item.title) === index
  );
  
  return uniqueResults.slice(0, 15);
}

// ==================== 格式化函数 ====================

/**
 * 判断时效类型
 */
function getTiming(item, config) {
  const title = item.title.toLowerCase();
  const snippet = (item.snippet || '').toLowerCase();
  
  // 突发关键词
  if (title.includes('突发') || title.includes('刚刚') || title.includes('最新') ||
      snippet.includes('突发') || snippet.includes('刚刚')) {
    return '突发';
  }
  
  // 热门关键词
  if (title.includes('热搜') || title.includes('热门') || title.includes('爆款') ||
      snippet.includes('热搜') || snippet.includes('热门')) {
    return '热门';
  }
  
  // 长效关键词或配置
  if (config.timing) return config.timing;
  
  return '热门';
}

/**
 * 生成流量标题
 */
function generateTitles(topic, categoryName) {
  const templates = TITLE_TEMPLATES[categoryName] || TITLE_TEMPLATES['微博热搜'];
  const shortTopic = topic.slice(0, 20);
  return templates.map(t => t.replace('{topic}', shortTopic));
}

/**
 * 格式化单个热点（含选题建议）
 */
function formatItemWithAdvice(item, config) {
  const title = item.title.replace(/<<<EXTERNAL_UNTRUSTED_CONTENT.*?>>>/g, '').trim();
  const snippet = item.snippet?.replace(/<<<EXTERNAL_UNTRUSTED_CONTENT.*?>>>/g, '').trim() || '';
  
  // 提取数据
  const dataMatch = snippet.match(/(\d+\.?\d*)\s*(亿|万|热度|阅读量|播放量)/);
  const data = dataMatch ? ` [${dataMatch[0]}]` : '';
  
  // 时效判断
  const timing = getTiming(item, config);
  const timingTip = TIMING_RULES[timing];
  
  // 生成标题
  const titles = generateTitles(title, config.name);
  
  // 互动话术
  const interaction = INTERACTION_TEMPLATES[config.name] || '你怎么看？评论区聊聊👇';
  
  let text = `- **${title.slice(0, 50)}**${data}\n`;
  text += `  🔗 来源：${item.url}\n`;
  text += `  ${timingTip}\n`;
  text += `  ✅ 适合：${config.suitable?.join(' / ') || '口播类 / 情感共鸣'}\n`;
  text += `  📍 平台：${config.platforms?.join(' / ') || '抖音 / B站'}\n`;
  text += `  💬 标题：${titles[0]}\n`;
  text += `         ${titles[1]}\n`;
  text += `  🎯 互动：${interaction}\n`;
  
  return text;
}

/**
 * 格式化分类内容（含选题建议）
 */
function formatCategoryWithAdvice(config, results) {
  if (results.length === 0) return '';
  
  let text = `${config.icon} ${config.name}\n`;
  
  if (config.subcategories) {
    for (const [subName, filterFn] of Object.entries(config.subcategories)) {
      const subItems = filterFn(results);
      if (subItems.length > 0) {
        text += `🔥 ${subName}\n`;
        for (const item of subItems) {
          text += formatItemWithAdvice(item, config) + '\n';
        }
      }
    }
  } else if (config.format === 'finance') {
    text += `🔥 实时数据\n`;
    for (const item of results.slice(0, 3)) {
      text += formatItemWithAdvice(item, config) + '\n';
    }
  } else {
    text += `🔥 热门\n`;
    for (const item of results.slice(0, 3)) {
      text += formatItemWithAdvice(item, config) + '\n';
    }
  }
  
  return text + '\n';
}

/**
 * 格式化完整日报
 */
function formatDailyReport(allData) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  
  let report = `🌟 ${year} 年 ${month} 月 ${day} 日 热点资讯日报 🌟\n\n`;
  report += `> 为短视频运营定制：热点 + 题材建议 + 标题模板 + 互动话术\n\n`;
  report += `---\n\n`;
  
  // 按顺序输出各分类
  const order = ['ai', 'douyin', 'bilibili', 'weibo', 'international', 'domestic', 'tech', 'calendar', 'videoAccount', 'finance'];
  
  for (const key of order) {
    if (allData[key]) {
      report += formatCategoryWithAdvice(SEARCH_CONFIG[key], allData[key]);
    }
  }
  
  // 平台建议
  report += `---\n\n`;
  report += `## 💡 平台内容建议\n\n`;
  for (const [platform, advice] of Object.entries(PLATFORM_ADVICE)) {
    report += `${advice}\n\n`;
  }
  
  report += `---\n\n`;
  report += `💡 *数据来源：Tavily 搜索聚合 | 每天 8:00 自动推送*\n`;
  report += `📝 *有具体热点想做内容？直接问我，我帮你出脚本！*`;
  
  return report;
}

// ==================== 主函数 ====================

async function main() {
  console.log('开始收集热点资讯...');
  
  const allData = {};
  
  // 并行搜索所有分类
  const searchPromises = Object.keys(SEARCH_CONFIG).map(async (key) => {
    const results = await searchCategory(SEARCH_CONFIG[key]);
    allData[key] = results;
    console.log(`${SEARCH_CONFIG[key].name}: ${results.length} 条`);
  });
  
  await Promise.all(searchPromises);
  
  const report = formatDailyReport(allData);
  
  console.log('热点日报生成完成');
  
  return {
    success: true,
    message: report,
    stats: Object.fromEntries(
      Object.keys(SEARCH_CONFIG).map(k => [k, allData[k]?.length || 0])
    )
  };
}

module.exports = { main, searchCategory, formatDailyReport, formatItemWithAdvice };

if (require.main === module) {
  main()
    .then(result => {
      if (result.message) {
        console.log('\n' + result.message);
      }
    })
    .catch(console.error);
}