
function sort(width, height, length, mass) {
  if ([width, height, length, mass].some(v => v < 0)) {
    throw new Error('Invalid input: values must be non-negative');
  }

  const volume = width * height * length;

  const isBulky =
    volume >= 1_000_000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150;

  const isHeavy = mass >= 20;

  if (isBulky && isHeavy) return 'REJECTED';
  if (isBulky || isHeavy) return 'SPECIAL';
  return 'STANDARD';
}

module.exports = sort;
