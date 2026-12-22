// 把 src/<页面>/ 的源码（含 src/_shared 共用文件）打包成仓库根目录的单个 <页面>.html
// 用法：node src/build.js            打包全部页面（自带 build.js 的页面不在此列）
//       node src/build.js brainstem  只打包指定页面
const fs = require('fs'), path = require('path');
const SRC = __dirname, ROOT = path.join(__dirname, '..');
function pages() {
  return fs.readdirSync(SRC, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.startsWith('_') && fs.existsSync(path.join(SRC, d.name, 'index.html')) && !fs.existsSync(path.join(SRC, d.name, 'build.js')))
    .map(d => d.name);
}
function build(page) {
  const dir = path.join(SRC, page);
  let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  html = html.replace(/<link rel="stylesheet" href="([^":]+\.css)">/g, (m, f) => '<style>\n' + fs.readFileSync(path.join(dir, f), 'utf8') + '\n</style>');
  html = html.replace(/<script src="([^":]+\.js)"><\/script>/g, (m, f) => {
    const js = fs.readFileSync(path.join(dir, f), 'utf8');
    if (/<\/script/i.test(js)) throw new Error(page + ': ' + f + ' contains a closing script tag');
    return '<script>\n' + js + '\n</script>';
  });
  if (/<script src="(?!https:)/.test(html) || /<link rel="stylesheet" href="(?!https:)/.test(html)) throw new Error(page + ': unbundled local file left');
  const out = path.join(ROOT, page + '.html');
  fs.writeFileSync(out, html);
  console.log('built', page + '.html', (Buffer.byteLength(html) / 1024).toFixed(0) + ' KB');
}
const args = process.argv.slice(2);
(args.length ? args : pages()).forEach(build);
