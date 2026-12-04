const artwork = document.querySelector('.hero-artwork');
const painting = artwork.querySelector('img');
const story = artwork.querySelector('details');
const summary = story.querySelector('summary');
let openedByHover = false;

painting.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse' && !story.open) {
    story.open = true;
    openedByHover = true;
  }
});

artwork.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && openedByHover) {
    story.open = false;
    openedByHover = false;
  }
});

summary.addEventListener('click', () => {
  openedByHover = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && story.open) {
    story.open = false;
    openedByHover = false;
  }
});
