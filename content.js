// 解析规则文本：一行一条，空行和 # 开头的注释行忽略。
// 纯文本按关键字处理（不区分大小写的包含匹配）；
// /pattern/ 或 /pattern/flags 按正则处理。
function parseRules(text) {
  const rules = [];
  for (const rawLine of (text || '').split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const match = line.match(/^\/(.+)\/([a-z]*)$/);
    if (match) {
      try {
        rules.push({ type: 'regex', re: new RegExp(match[1], match[2]) });
      } catch (e) {
        console.warn('[V2EX Blocker] 无效正则已跳过:', line, e);
      }
    } else {
      rules.push({ type: 'keyword', text: line.toLowerCase() });
    }
  }
  return rules;
}

function matchRules(title, rules) {
  const lower = title.toLowerCase();
  return rules.some((rule) =>
    rule.type === 'regex' ? rule.re.test(title) : lower.includes(rule.text)
  );
}

function hideTopics(rules) {
  if (!rules.length) return 0;
  let hidden = 0;
  // 主题列表条目：首页/各节点页的 .cell.item，标题在 a.topic-link
  for (const cell of document.querySelectorAll('.cell.item')) {
    const link = cell.querySelector('a.topic-link');
    if (!link) continue;
    if (matchRules(link.textContent.trim(), rules)) {
      cell.style.display = 'none';
      hidden++;
    }
  }
  return hidden;
}

chrome.storage.sync.get('rules', ({ rules }) => {
  hideTopics(parseRules(rules));
});
