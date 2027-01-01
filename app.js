// 모바일 메뉴 제어
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', '메뉴 열기');
    navigation.classList.remove('is-open');
  });
});

// 현재 연도
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// 데이터 렌더링
const DATA = window.MAGAZINE_DATA;

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getBadgeClass(group) {
  if (group === '대구·경북') return 'badge-local';
  if (group === '전국대회') return 'badge-nat';
  if (group === '리그·국제') return 'badge-league';
  return 'badge-etc';
}

function formatAwardsHtml(awardsText) {
  if (!awardsText) {
    return '<p class="result-empty-note">세부 시상내역은 네이버 밴드 원글에서 확인하실 수 있습니다.</p>';
  }
  const lines = awardsText.split('\n').filter(Boolean);
  const items = lines.map((ln) => {
    const m = ln.match(/^(\[[^\]]+\])\s*(.*)$/);
    if (m) {
      return `<li><strong>${escapeHtml(m[1])}</strong>${escapeHtml(m[2])}</li>`;
    }
    return `<li>${escapeHtml(ln)}</li>`;
  }).join('');
  return `<ul class="awards-lines">${items}</ul>`;
}

if (DATA) {
  // 1. 대회결과 검색 & 필터
  let activeGroup = '전체';
  let onlyAwards = true;
  let searchQuery = '';
  let visibleLimit = 12;

  const listEl = document.querySelector('#results-list');
  const countEl = document.querySelector('#results-count');
  const moreBtn = document.querySelector('#results-more');
  const searchInput = document.querySelector('#result-search');
  const onlyAwardsCheck = document.querySelector('#only-awards');

  function renderResults() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = DATA.tournaments.filter((t) => {
      if (activeGroup !== '전체' && t.group !== activeGroup) return false;
      if (onlyAwards && !t.hasAwards) return false;
      if (q) {
        const hay = `${t.title} ${t.venue} ${t.awards} ${t.type} ${t.date}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.innerHTML = `총 <b>${filtered.length}개</b> 대회 표시 중 (전체 ${DATA.tournaments.length}개 · 상세 시상내역 ${DATA.meta.detailedAwards2026}개)`;
    }

    const slice = filtered.slice(0, visibleLimit);
    if (!slice.length) {
      listEl.innerHTML = '<p style="grid-column:1/-1;color:#5c687c;padding:24px 0;">조건에 맞는 대회 결과가 없습니다. 검색어나 필터를 조정해 보세요.</p>';
    } else {
      listEl.innerHTML = slice.map((t, idx) => `
        <details class="result-card"${idx < 2 && t.hasAwards ? ' open' : ''}>
          <summary class="result-summary">
            <div class="result-top">
              <span class="badge ${getBadgeClass(t.group)}">${escapeHtml(t.group)}</span>
              ${t.hasAwards ? '<span class="badge badge-award">부별 시상내역</span>' : ''}
              <span class="result-date">${escapeHtml(t.date)}</span>
            </div>
            <div class="result-title">${escapeHtml(t.title)}</div>
            ${t.venue ? `<div class="result-venue">${escapeHtml(t.venue)}</div>` : ''}
            <div class="result-expand-hint">${t.hasAwards ? '클릭하여 부별 우승·준우승·3위 보기 ▾' : '밴드 원글 링크 보기 ▾'}</div>
          </summary>
          <div class="result-body">
            ${formatAwardsHtml(t.awards)}
            <a class="band-post-link" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">
              밴드 원글 바로가기 ↗
            </a>
          </div>
        </details>
      `).join('');
    }

    if (moreBtn) {
      if (filtered.length > visibleLimit) {
        moreBtn.hidden = false;
        moreBtn.textContent = `대회결과 더 보기 (${filtered.length - visibleLimit}건 남음)`;
      } else {
        moreBtn.hidden = true;
      }
    }
  }

  document.querySelectorAll('#results .filter-pills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#results .filter-pills .pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeGroup = btn.dataset.group || '전체';
      visibleLimit = 12;
      renderResults();
    });
  });

  onlyAwardsCheck?.addEventListener('change', () => {
    onlyAwards = onlyAwardsCheck.checked;
    visibleLimit = 12;
    renderResults();
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    visibleLimit = 20;
    renderResults();
  });

  moreBtn?.addEventListener('click', () => {
    visibleLimit += 16;
    renderResults();
  });

  renderResults();

  // 2. 족구용품 소식 렌더링
  const gearGrid = document.querySelector('#gear-grid');
  if (gearGrid && Array.isArray(DATA.gear)) {
    gearGrid.innerHTML = DATA.gear.map((g) => `
      <a class="gear-card" href="${escapeHtml(g.url)}" target="_blank" rel="noopener noreferrer">
        <div class="gear-meta">
          <span class="gear-tag">#족구용품</span>
          <span>${escapeHtml(g.date)}</span>
        </div>
        <div class="gear-title">${escapeHtml(g.title)}</div>
        ${g.summary ? `<p class="gear-summary">${escapeHtml(g.summary)}</p>` : ''}
        <span class="gear-link">밴드에서 자세히 보기 ↗</span>
      </a>
    `).join('');
  }

  // 3. 동호인 협력 영업장 (55곳) 검색 & 필터
  let activeBizGroup = '전체';
  let bizQuery = '';
  let bizLimit = 12;

  const bizGrid = document.querySelector('#biz-grid');
  const bizCountEl = document.querySelector('#biz-count');
  const bizMoreBtn = document.querySelector('#biz-more');
  const bizSearchInput = document.querySelector('#biz-search');

  function formatTelHref(phoneText) {
    const digits = String(phoneText || '').replace(/[^0-9+]/g, '');
    return digits ? `tel:${digits}` : '#';
  }

  function renderBusinesses() {
    if (!bizGrid || !Array.isArray(DATA.businesses)) return;
    const q = bizQuery.trim().toLowerCase();
    const filtered = DATA.businesses.filter((b) => {
      if (activeBizGroup !== '전체' && b.group !== activeBizGroup) return false;
      if (q) {
        const hay = `${b.shop} ${b.cat} ${b.group} ${b.owner} ${b.team} ${b.phone} ${b.addr} ${b.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (bizCountEl) {
      bizCountEl.innerHTML = `총 <b>${filtered.length}곳</b> 표시 중 (전체 ${DATA.businesses.length}곳)`;
    }

    const slice = filtered.slice(0, bizLimit);
    if (!slice.length) {
      bizGrid.innerHTML = '<p style="grid-column:1/-1;color:#5c687c;padding:24px 0;">조건에 맞는 협력 영업장이 없습니다. 검색어나 업종 필터를 조정해 보세요.</p>';
    } else {
      bizGrid.innerHTML = slice.map((b) => `
        <article class="biz-card">
          <div class="biz-top">
            <span class="biz-group">${escapeHtml(b.group)}</span>
            ${b.team ? `<span class="biz-team">${escapeHtml(b.team)}</span>` : ''}
          </div>
          <div class="biz-name">${escapeHtml(b.shop)}</div>
          <div class="biz-cat">${escapeHtml(b.cat)}</div>
          <div class="biz-info">
            ${b.owner ? `<div class="biz-row"><b>대표자</b><span>${escapeHtml(b.owner)}</span></div>` : ''}
            ${b.addr ? `<div class="biz-row"><b>주소</b><span>${escapeHtml(b.addr)}</span></div>` : ''}
            ${b.phones && b.phones.length ? `
              <div class="biz-phones">
                ${b.phones.map((ph) => `<a class="tel-btn" href="${formatTelHref(ph)}">📞 ${escapeHtml(ph)}</a>`).join('')}
              </div>
            ` : ''}
            ${b.note ? `<p class="biz-note">${escapeHtml(b.note)}</p>` : ''}
          </div>
          <div class="biz-foot">
            <a class="band-post-link" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">밴드 명함 원글 ↗</a>
          </div>
        </article>
      `).join('');
    }

    if (bizMoreBtn) {
      if (filtered.length > bizLimit) {
        bizMoreBtn.hidden = false;
        bizMoreBtn.textContent = `협력 영업장 더 보기 (${filtered.length - bizLimit}곳 남음)`;
      } else {
        bizMoreBtn.hidden = true;
      }
    }
  }

  document.querySelectorAll('.biz-pills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.biz-pills .pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeBizGroup = btn.dataset.bizGroup || '전체';
      bizLimit = 12;
      renderBusinesses();
    });
  });

  bizSearchInput?.addEventListener('input', () => {
    bizQuery = bizSearchInput.value;
    bizLimit = 24;
    renderBusinesses();
  });

  bizMoreBtn?.addEventListener('click', () => {
    bizLimit += 18;
    renderBusinesses();
  });

  renderBusinesses();

  // 4. 밴드 15개 게시판 렌더링
  let activeBoardCat = '전체';
  const boardsGrid = document.querySelector('#boards-grid');

  function renderBoards() {
    const items = DATA.boards.filter((b) => activeBoardCat === '전체' || b.cat === activeBoardCat);
    boardsGrid.innerHTML = items.map((b) => `
      <a class="board-card" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">
        <div class="board-card-top">
          <span class="board-cat">${escapeHtml(b.cat)}</span>
          <span class="board-cnt">2026년 ${b.count.toLocaleString()}건</span>
        </div>
        <div class="board-name">${escapeHtml(b.name)}</div>
        <span class="board-go">밴드 게시판 이동 ↗</span>
      </a>
    `).join('');
  }

  document.querySelectorAll('.board-pills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.board-pills .pill').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeBoardCat = btn.dataset.boardCat || '전체';
      renderBoards();
    });
  });
  renderBoards();

  // 3. 2026 월별 통계 바 차트
  const chartEl = document.querySelector('#monthly-chart');
  const chartTitle = document.querySelector('#chart-title');
  const chartSub = document.querySelector('#chart-sub');

  function renderChart(metric) {
    const values = DATA.monthly.map((m) => m[metric]);
    const maxVal = Math.max(...values, 1);

    if (metric === 'posts') {
      chartTitle.textContent = '2026년 월별 게시글 추이';
      chartSub.textContent = `연간 총 ${DATA.meta.totalPosts2026.toLocaleString()}건 (월평균 ${(DATA.meta.totalPosts2026 / 12).toFixed(1)}건)`;
    } else {
      chartTitle.textContent = '2026년 월별 #출석부 댓글 참여 추이';
      chartSub.textContent = `연간 ${DATA.meta.attendanceDays2026}일 운영 · 누적 댓글 ${DATA.meta.attendanceComments2026.toLocaleString()}건 (익명 집계)`;
    }

    chartEl.innerHTML = DATA.monthly.map((m) => {
      const val = m[metric];
      const pct = Math.max(4, Math.round((val / maxVal) * 100));
      const isPeak = val === maxVal;
      return `
        <div class="bar-col" title="${m.month}월: ${val.toLocaleString()}건">
          <span class="bar-val">${val.toLocaleString()}</span>
          <div class="bar-track">
            <div class="bar-fill${isPeak ? ' is-peak' : ''}" style="height:${pct}%"></div>
          </div>
          <span class="bar-label">${m.month}월</span>
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('.switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.switch-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderChart(btn.dataset.metric || 'posts');
    });
  });

  renderChart('posts');
}
