(() => {
  const notify = window.Notiflix?.Notify;
  if (!notify) return;

  const names = [
    'Maria', 'Ana', 'Francisca', 'Antônia', 'Adriana', 'Juliana', 'Márcia',
    'Fernanda', 'Patrícia', 'Aline', 'Sandra', 'Camila', 'Amanda', 'Bruna',
    'Jéssica', 'Letícia', 'Júlia', 'Luciana', 'Vanessa', 'Mariana', 'Gabriela',
    'Vera', 'Vitória', 'Larissa', 'Cláudia', 'Beatriz', 'Rita', 'Luana',
    'Sônia', 'Renata', 'Eliane',
  ];
  const options = {
    position: 'left-bottom',
    cssAnimationStyle: 'from-left',
    plainText: false,
    timeout: 4000,
  };

  function showNotification() {
    if (!document.hidden) {
      const name = names[Math.floor(Math.random() * names.length)];
      notify.Success(`<strong>${name}</strong> acabou de comprar`, options);
    }
    const delay = 4 + Math.floor(Math.random() * 17);
    window.setTimeout(showNotification, delay * 1000);
  }

  window.setTimeout(showNotification, 4000);
})();
