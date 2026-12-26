const en = document.documentElement.lang === 'en';
const copy = en ? 'Copy' : 'نسخ';

for (const pre of document.querySelectorAll<HTMLElement>('.prose pre, .start pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = copy;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent?.trimEnd() ?? '');
      button.textContent = en ? 'Copied' : 'تم النسخ';
    } catch {
      button.textContent = en ? 'Could not copy' : 'تعذر النسخ';
    }
    setTimeout(() => (button.textContent = copy), 1600);
  });
  const frame = document.createElement('div');
  frame.className = 'code';
  pre.replaceWith(frame);
  frame.append(pre, button);
}
