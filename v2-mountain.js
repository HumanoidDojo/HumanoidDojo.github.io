// Extend the existing leaderboard renderers without owning a second copy of the data.
(() => {
  function setup() {
    const mountain = document.getElementById('frontier');
    if (!mountain) return;
    const controls = mountain.querySelector('.lb-hero-track-controls');
    const tabs = Array.from(controls.querySelectorAll('[role="tab"]'));
    const cue = mountain.querySelector('.lb-hero-scroll-cue');
    const boards = document.getElementById('lb-multi-root');
    const table = boards || document.getElementById('home-leaderboard-table');
    const place = { '🥇': '1', '🥈': '2', '🥉': '3' };
    const metricLabel = { sr: 'Success rate (%)', score: 'Progress score (PS)' };

    // Keep the metric in the same place when the Tac hand selector appears.
    const secondary = controls.querySelector('.lb-hero-control-row');
    const hand = controls.querySelector('#frontier-tac-hand');
    if (hand) secondary.append(hand);
    function updateControls() {
      const active = tabs.find(tab => tab.classList.contains('active')) || tabs[0];
      tabs.forEach(tab => { tab.tabIndex = tab === active ? 0 : -1; });
      controls.querySelectorAll('.lb-seg button').forEach(button => {
        button.setAttribute('aria-pressed', String(button.classList.contains('active')));
        if (button.dataset.rankby) button.title = metricLabel[button.dataset.rankby];
      });
      secondary.hidden = active.dataset.track === 'real';
      const name = active.textContent.trim();
      const anchor = name.toLowerCase();
      cue.setAttribute('href', boards ? '#' + anchor : '#home-leaderboard-table');
      cue.setAttribute('aria-label', 'View ' + name + ' results');
      cue.firstElementChild.textContent = 'View ' + name + ' results';
    }
    updateControls();
    new MutationObserver(updateControls).observe(controls, {
      subtree: true, attributes: true, attributeFilter: ['class']
    });
    controls.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const target = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        Home: 0, End: tabs.length - 1
      }[event.key];
      if (target == null) return;
      event.preventDefault();
      tabs[target].focus();
      tabs[target].click();
    });

    function updateTables() {
      // Convert the original medal values, preserving ties, sorting and filters.
      table.querySelectorAll('.rank-cell').forEach(cell => {
        const rank = place[cell.textContent.trim()];
        if (rank) {
          cell.textContent = rank;
          cell.dataset.place = rank;
        }
      });
      table.querySelectorAll('th.sortable').forEach(header => {
        header.tabIndex = 0;
        if (header.classList.contains('sorted')) {
          header.setAttribute('aria-sort', header.textContent.includes('↑') ? 'ascending' : 'descending');
        }
      });
      if (!boards) return;
      const labelText = {
        'RANK BY': 'Rank by', 'TYPE': 'Type', 'HAND': 'Hand',
        'RANKED BY AVG SUCCESS RATE (%)': 'Ranked by average success rate'
      };
      boards.querySelectorAll('.lb-board-card').forEach(board => {
        const heading = board.querySelector('.lb-board-title');
        heading.textContent = heading.textContent.replace(/^HumanoidDojo-/, '');
        const name = heading.textContent;
        board.querySelector('table').setAttribute('aria-label', name + ' results');
        board.querySelector('.lb-sync-frontier-btn').textContent = 'View on mountain ↑';
        const search = board.querySelector('.lb-search');
        search.placeholder = 'Search models';
        search.setAttribute('aria-label', 'Search ' + name + ' models');
        board.querySelectorAll('.lb-controls > span').forEach(span => {
          span.textContent = labelText[span.textContent] || span.textContent;
        });
        board.querySelectorAll('[data-b-rankby], [data-tac-hand]').forEach(button => {
          button.setAttribute('aria-pressed', String(button.classList.contains('active')));
          if (button.dataset.bRankby) button.title = metricLabel[button.dataset.bRankby];
        });
      });
    }
    updateTables();
    // The original app replaces either every board or just the preview tbody.
    const renderer = boards || table.querySelector('tbody');
    new MutationObserver(updateTables).observe(renderer, { childList: true });
    table.addEventListener('keydown', event => {
      const header = event.target.closest('th.sortable');
      if (!header || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      const key = header.dataset.bSort || header.dataset.sort;
      const boardId = header.closest('.lb-board-card')?.id;
      header.click();
      const scope = boardId ? document.getElementById(boardId) : table;
      scope.querySelector('[data-b-sort="' + key + '"], [data-sort="' + key + '"]')?.focus({ preventScroll: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
