// The pairing and language panel shared by all Atlas actions.
(() => {
  const { streamDeckClient } = SDPIComponents;
  const item = document.createElement('sdpi-item');
  item.setAttribute('label', 'Atlas');
  const status = document.createElement('p');
  status.className = 'atlas-status';
  status.textContent = 'Looking for Atlas…';
  const button = document.createElement('sdpi-button');
  button.className = 'atlas-pair';
  button.textContent = 'Pair with Atlas';
  button.hidden = true;
  button.addEventListener('click', () => streamDeckClient.send('sendToPlugin', { event: 'pair' }));
  item.append(status, button);

  const languageItem = document.createElement('sdpi-item');
  languageItem.setAttribute('label', 'Language');
  const languageSelect = document.createElement('select');
  languageSelect.className = 'atlas-language';
  languageSelect.add(new Option('English', 'en'));
  languageSelect.add(new Option('Italiano', 'it'));
  languageSelect.disabled = true;
  languageSelect.addEventListener('change', () => {
    streamDeckClient.send('sendToPlugin', { event: 'language', language: languageSelect.value });
  });
  languageItem.append(languageSelect);
  document.body.append(item, languageItem);

  const attributes = ['label', 'placeholder', 'loading'].flatMap((attribute) =>
    Array.from(document.querySelectorAll(`[data-it-${attribute}]`), (element) => ({
      element, attribute, en: element.getAttribute(attribute), it: element.getAttribute(`data-it-${attribute}`),
    })),
  );
  const texts = Array.from(document.querySelectorAll('[data-it]'), (element) => ({
    element, en: element.textContent, it: element.dataset.it,
  }));
  let language = 'en';

  function showLanguage(next) {
    languageSelect.value = next;
    languageSelect.disabled = false;
    if (language === next) return;
    language = next;
    document.documentElement.lang = next;
    languageItem.setAttribute('label', next === 'it' ? 'Lingua' : 'Language');
    languageSelect.setAttribute('aria-label', next === 'it' ? 'Lingua' : 'Language');
    button.textContent = next === 'it' ? 'Abbina ad Atlas' : 'Pair with Atlas';
    for (const entry of attributes) entry.element.setAttribute(entry.attribute, entry[next]);
    for (const entry of texts) {
      // sdpi-select tracks option additions and removals, so replace the option to refresh its label.
      if (entry.element instanceof HTMLOptionElement) {
        const option = entry.element.cloneNode(false);
        option.textContent = entry[next];
        entry.element.replaceWith(option);
        entry.element = option;
      } else {
        entry.element.textContent = entry[next];
      }
    }
  }

  languageSelect.setAttribute('aria-label', 'Language');
  streamDeckClient.sendToPropertyInspector.subscribe((message) => {
    const payload = message.payload;
    if (!payload || payload.event !== 'status') return;
    if (payload.language === 'it' || payload.language === 'en') showLanguage(payload.language);
    status.textContent = payload.text;
    status.dataset.link = payload.link;
    button.hidden = payload.link !== 'unpaired';
  });
  streamDeckClient.send('sendToPlugin', { event: 'status' });
})();
