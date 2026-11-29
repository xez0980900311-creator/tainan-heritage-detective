const fields = [...document.querySelectorAll('[data-note]')];
const status = document.querySelector('#save-state');
for (const field of fields) {
  const key = `tainan-fieldnotes-${field.dataset.note}`;
  field.value = localStorage.getItem(key) || '';
  field.addEventListener('input', () => {
    localStorage.setItem(key, field.value);
    status.textContent = '已儲存在這台裝置的瀏覽器裡。';
  });
}
document.querySelector('#clear-notes').addEventListener('click', () => {
  for (const field of fields) {
    localStorage.removeItem(`tainan-fieldnotes-${field.dataset.note}`);
    field.value = '';
  }
  status.textContent = '筆記已從這台裝置清除。';
});
