const $rules = document.getElementById('rules');
const $status = document.getElementById('status');
const $showPlaceholder = document.getElementById('showPlaceholder');

chrome.storage.sync.get(['rules', 'showPlaceholder'], ({ rules, showPlaceholder }) => {
  $rules.value = rules || '';
  // 占位条默认关闭，纯屏蔽；需要核对误屏蔽时再打开
  $showPlaceholder.checked = showPlaceholder === true;
});

function save() {
  chrome.storage.sync.set(
    { rules: $rules.value, showPlaceholder: $showPlaceholder.checked },
    () => {
      $status.style.visibility = 'visible';
      setTimeout(() => { $status.style.visibility = 'hidden'; }, 1500);
    }
  );
}

document.getElementById('save').addEventListener('click', save);
// 开关即时生效，不用点保存
$showPlaceholder.addEventListener('change', save);
