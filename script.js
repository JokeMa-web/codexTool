const greetButton = document.getElementById('greetButton');
const message = document.getElementById('message');

greetButton.addEventListener('click', () => {
  message.textContent = '你好，Codex！';
});
