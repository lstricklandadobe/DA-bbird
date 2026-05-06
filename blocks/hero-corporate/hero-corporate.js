export default function decorate(block) {
  const pic = block.querySelector('picture');
  if (pic) {
    const img = pic.querySelector('img');
    if (img) {
      img.setAttribute('loading', 'eager');
    }
  }
}
