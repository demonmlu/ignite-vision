(() => {
  const icons = [
    '<circle cx="21" cy="21" r="15"/><path d="m32 32 11 11M12 21a9 9 0 0 1 9-9"/>',
    '<circle cx="17" cy="24" r="14"/><circle cx="31" cy="24" r="14"/><path d="m20 24 3 3 5-6"/>',
    '<circle cx="24" cy="24" r="20"/><ellipse cx="24" cy="24" rx="9" ry="20"/><path d="M5 18h38M5 30h38"/>',
    '<path d="M26 3 9 27h13l-1 18 18-25H25zM5 12h8M36 36h7"/>'
  ];
  document.querySelectorAll('.card-border').forEach((el,i) => {
    el.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 48 48" aria-hidden="true">'+icons[i]+'</svg>');
  });
  const cards = document.querySelectorAll('.challenge-card');
  document.querySelectorAll('.scene img').forEach((img,i) => {
    const copy = img.cloneNode();
    copy.className = 'mobile-photo';
    cards[i].prepend(copy);
  });
})();
