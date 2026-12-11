// Absolute paths of the app's own files.
const path = require('path');

const SRC = path.join(__dirname, '..');

module.exports = {
  preload: path.join(SRC, 'preload', 'index.js'),
  locales: path.join(SRC, 'locales'),
  // Renderer page entry, e.g. page('toolbar') -> src/renderer/toolbar/index.html
  page: (name) => path.join(SRC, 'renderer', name, 'index.html'),
};
