(function () {
  initTheme();

  var params = new URLSearchParams(window.location.search);
  var file = params.get('file');
  if (!file) {
    document.getElementById('postContent').innerHTML = '<p>글을 찾을 수 없습니다.</p>';
    return;
  }

  var posts = window.POSTS_DATA || [];
  var post = null;
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].file === file) { post = posts[i]; break; }
  }

  if (!post) {
    document.getElementById('postContent').innerHTML = '<p>글을 불러올 수 없습니다.</p>';
    return;
  }

  renderMeta(post);
  renderContent(post.body);
  renderToc();
  document.title = (post.title || 'Blog Post') + ' — Blog';

  function renderMeta(meta) {
    var container = document.getElementById('postMeta');
    var tagsHtml = '';
    if (meta.tags && Array.isArray(meta.tags)) {
      tagsHtml = '<div class="meta-tags">' +
        meta.tags.map(function (t) { return '<span>' + escapeHtml(t) + '</span>'; }).join('') +
        '</div>';
    }
    container.innerHTML =
      '<h1>' + escapeHtml(meta.title || '') + '</h1>' +
      '<div class="meta-date">' + escapeHtml(meta.date || '') + '</div>' +
      tagsHtml;
  }

  function renderContent(body) {
    document.getElementById('postContent').innerHTML = marked.parse(body);
  }

  function renderToc() {
    var headings = document.querySelectorAll('.post-content h2, .post-content h3');
    if (headings.length === 0) return;

    var tocContainer = document.getElementById('postToc');
    var html = '<h3>목차</h3><ul>';

    headings.forEach(function (h, i) {
      var id = 'heading-' + i;
      h.id = id;
      var level = h.tagName === 'H3' ? ' class="toc-h3"' : '';
      html += '<li' + level + '><a href="#' + id + '">' + escapeHtml(h.textContent) + '</a></li>';
    });

    html += '</ul>';
    tocContainer.innerHTML = html;
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
})();
