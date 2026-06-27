const fs = require('fs');
const path = require('path');

const postsDir = path.join(__dirname, 'posts');
const outputFile = path.join(postsDir, 'index.js');

const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));

const posts = files.map(file => {
  const content = fs.readFileSync(path.join(postsDir, file), 'utf-8');
  const { meta, body } = parseFrontmatter(content);
  return {
    file,
    title: meta.title || file.replace('.md', ''),
    date: meta.date || '',
    tags: meta.tags || [],
    summary: meta.summary || '',
    body
  };
});

posts.sort((a, b) => b.date.localeCompare(a.date));

const js = 'var POSTS_DATA = ' + JSON.stringify(posts, null, 2) + ';\n';
fs.writeFileSync(outputFile, js, 'utf-8');
console.log(`index.js 생성 완료: ${posts.length}개의 글`);

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: text };

  const meta = {};
  match[1].split('\n').forEach(line => {
    const idx = line.indexOf(':');
    if (idx === -1) return;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map(s => s.trim());
    }
    meta[key] = val;
  });
  return { meta, body: match[2] };
}
