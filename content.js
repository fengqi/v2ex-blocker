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
        rules.push({ type: 'regex', re: new RegExp(match[1], match[2]), raw: line });
      } catch (e) {
        console.warn('[V2EX Blocker] 无效正则已跳过:', line, e);
      }
    } else {
      rules.push({ type: 'keyword', text: line.toLowerCase(), raw: line });
    }
  }
  return rules;
}

function matchRule(title, rules) {
  const lower = title.toLowerCase();
  return rules.find((rule) =>
    rule.type === 'regex' ? rule.re.test(title) : lower.includes(rule.text)
  );
}

// 在被屏蔽条目原位置插入占位条，显示标题和命中规则，点击可临时恢复显示，用于核对误屏蔽
function addPlaceholder(cell, title, rule, index) {
  const ph = document.createElement('div');
  ph.className = 'cell';
  ph.style.cssText =
    'padding:10px;font-size:12px;line-height:1.6;color:#999;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';

  let revealed = false;
  const render = () => {
    ph.textContent = revealed
      ? `[已恢复] 第 ${index} 条: ${title} — 点击重新屏蔽`
      : `[已屏蔽] 第 ${index} 条: ${title}（规则: ${rule.raw}）— 点击临时显示`;
  };
  render();

  ph.addEventListener('click', () => {
    revealed = !revealed;
    cell.style.display = revealed ? '' : 'none';
    render();
  });

  cell.insertAdjacentElement('afterend', ph);
}

function hideTopics(rules, showPlaceholder) {
  if (!rules.length) return;
  let hidden = 0;
  // 主题列表条目：首页/各节点页的 .cell.item，标题在 a.topic-link
  for (const cell of document.querySelectorAll('.cell.item')) {
    const link = cell.querySelector('a.topic-link');
    if (!link) continue;
    const title = link.textContent.trim();
    const rule = matchRule(title, rules);
    if (!rule) continue;

    cell.style.display = 'none';
    hidden++;
    if (showPlaceholder) addPlaceholder(cell, title, rule, hidden);
    console.info('[V2EX Blocker] 已屏蔽:', title, '规则:', rule.raw);
  }
}

chrome.storage.sync.get(['rules', 'showPlaceholder'], ({ rules, showPlaceholder }) => {
  hideTopics(parseRules(rules), showPlaceholder === true);
});
