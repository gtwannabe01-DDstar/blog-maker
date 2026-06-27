(function () {
  initTheme();

  var posts = window.POSTS_DATA || [];
  if (posts.length === 0) {
    document.getElementById('postList').innerHTML =
      '<p style="text-align:center;color:var(--text-secondary)">글이 없습니다. posts/index.js에 글 데이터를 추가하세요.</p>';
    return;
  }
  posts.sort(function (a, b) { return b.date.localeCompare(a.date); });
  renderTags(posts);
  renderPosts(posts);

  function renderTags(posts) {
    var tagSet = {};
    posts.forEach(function (p) {
      (p.tags || []).forEach(function (t) { tagSet[t] = true; });
    });
    var tags = Object.keys(tagSet);
    if (tags.length === 0) return;

    var container = document.getElementById('tagsFilter');
    var allBtn = document.createElement('button');
    allBtn.className = 'tag-btn active';
    allBtn.textContent = '전체';
    allBtn.onclick = function () { filterByTag(null, posts); };
    container.appendChild(allBtn);

    tags.forEach(function (tag) {
      var btn = document.createElement('button');
      btn.className = 'tag-btn';
      btn.textContent = tag;
      btn.onclick = function () { filterByTag(tag, posts); };
      container.appendChild(btn);
    });
  }

  function filterByTag(tag, posts) {
    var buttons = document.querySelectorAll('.tag-btn');
    buttons.forEach(function (b) { b.classList.remove('active'); });
    event.target.classList.add('active');

    if (!tag) {
      renderPosts(posts);
    } else {
      var filtered = posts.filter(function (p) {
        return (p.tags || []).indexOf(tag) !== -1;
      });
      renderPosts(filtered);
    }
  }

  function renderPosts(posts) {
    var container = document.getElementById('postList');
    container.innerHTML = '';

    posts.forEach(function (post) {
      var card = document.createElement('a');
      card.className = 'post-card';
      card.href = 'post.html?file=' + encodeURIComponent(post.file);

      var tagsHtml = (post.tags || []).map(function (t) {
        return '<span>' + escapeHtml(t) + '</span>';
      }).join('');

      card.innerHTML =
        '<h2>' + escapeHtml(post.title) + '</h2>' +
        '<div class="card-date">' + escapeHtml(post.date) + '</div>' +
        '<div class="card-summary">' + escapeHtml(post.summary || '') + '</div>' +
        '<div class="card-tags">' + tagsHtml + '</div>';

      container.appendChild(card);
    });
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
})();

