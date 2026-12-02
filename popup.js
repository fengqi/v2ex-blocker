const $rules = document.getElementById('rules');
const $status = document.getElementById('status');

chrome.storage.sync.get('rules', ({ rules }) => {
  $rules.value = rules || '';
});

document.getElementById('save').addEventListener('click', () => {
  chrome.storage.sync.set({ rules: $rules.value }, () => {
    $status.style.visibility = 'visible';
    setTimeout(() => { $status.style.visibility = 'hidden'; }, 1500);
  });
});
