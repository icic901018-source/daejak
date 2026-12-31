(function () {
  'use strict';
  // Public base versions only. Add another entry to attach samples to an existing card.
  // For a new category, also set create, icon and description.
  // 교회 소개, 교회 교육부서 소개, 예배 안내 인트로, 행사 오프닝·카운트다운, 선교·봉사 보고 샘플 추가 (2027-01-01).
  const videoSamples = [
  {
    "id": "event",
    "title": "수련회 후기 영상",
    "videos": [
      {
        "code": "E2",
        "label": "1분 · 시네마틱 레터박스",
        "driveId": "1vc2Hwy-G0pgXt3hEwNvGDcBkmvcYlRlm",
        "thumbnail": "assets/samples/e2.webp"
      },
      {
        "code": "E1",
        "label": "3분 · 신나는 멀티 분할",
        "driveId": "1kKJePQIzvT4XsPYbh0yoWcthIAQSNY3Z",
        "thumbnail": "assets/samples/e1.webp"
      },
      {
        "code": "E3",
        "label": "3분 · 신남에서 감동으로",
        "driveId": "1Lt30TF-6TLfeQYyAIPmO0XbmjUDzqfM9",
        "thumbnail": "assets/samples/e3.webp"
      }
    ]
  },
  {
    "id": "church",
    "title": "교회 소개 영상",
    "videos": [
      {
        "code": "A1",
        "label": "1분 · 따뜻한 포토북",
        "driveId": "16gezUDrdJbXEHy7x2sDqS6ITXGw_IuKk",
        "thumbnail": "assets/samples/a1.webp"
      }
    ]
  },
  {
    "id": "edu",
    "title": "교회 교육부서 소개 영상",
    "videos": [
      {
        "code": "A2",
        "label": "교육부서 소개 · 3분 · 모던 미니멀",
        "driveId": "1nHherE-5OuUHD-EQMCC7B3YTnc575fQ1",
        "thumbnail": "assets/samples/a2.webp"
      },
      {
        "code": "A3",
        "label": "청소년부 소개 · 1분 · MZ 감각",
        "driveId": "17J7d5So6s5sqHXW_6OHKfdj8lWbIJlxc",
        "thumbnail": "assets/samples/a3.webp"
      }
    ]
  },
  {
    "id": "family",
    "title": "가족 사진 영상",
    "videos": [
      {
        "code": "F2",
        "label": "1분 · 모던 필름",
        "driveId": "1SAyRALR02YRbP-uwfJeLq3DTf49xFRfn",
        "thumbnail": "assets/samples/f2.webp"
      },
      {
        "code": "F1",
        "label": "3분 · 수채화 감성",
        "driveId": "1J6g7OC9xFtvKxxlwvYJtLsyGP8unYZR9",
        "thumbnail": "assets/samples/f1.webp"
      }
    ]
  },
  {
    "id": "celebration",
    "title": "생일·결혼기념 축하",
    "create": true,
    "icon": "🎂",
    "description": "생일과 결혼기념일의 소중한 순간을 영상으로 담아 축하해요.",
    "videos": [
      {
        "code": "B1",
        "label": "아이 생일 · 1분",
        "driveId": "1hM-Jk9lBAPYk6iaGTPfNpCLaLBZOrXfl",
        "thumbnail": "assets/samples/b1.webp"
      },
      {
        "code": "B2",
        "label": "결혼기념 · 3분",
        "driveId": "14zRfo4v7ojpTkVnxOAzu6WvGPcYn_adp",
        "thumbnail": "assets/samples/b2.webp"
      }
    ]
  },
  {
    "id": "graduation",
    "title": "졸업·입학",
    "create": true,
    "icon": "🎓",
    "description": "졸업하는 날과 설레는 입학의 순간을 한 편의 영상으로 남겨요.",
    "videos": [
      {
        "code": "G2",
        "label": "입학 · 1분",
        "driveId": "1hqbp9DnljnWNiowqWaLq-maQyM5det97",
        "thumbnail": "assets/samples/g2.webp"
      },
      {
        "code": "G1",
        "label": "졸업 · 3분",
        "driveId": "1Doq7T45G5BcQgEid1aEx5Ft3drOUhCdn",
        "thumbnail": "assets/samples/g1.webp"
      }
    ]
  },
  {
    "id": "worship-intro",
    "title": "예배 안내 인트로",
    "create": true,
    "icon": "🙏",
    "description": "예배가 시작되기 전, 예배 안내를 영상으로 전해 드려요.",
    "videos": [
      {
        "code": "WB1",
        "label": "1분 · 경건한 시네마틱",
        "driveId": "1xhUn-xmCLnm3e_lWEox5LFJIjuR45nKY",
        "thumbnail": "assets/samples/wb1.webp"
      },
      {
        "code": "WB2",
        "label": "1분 · 모던 워십",
        "driveId": "1lXQJCX_CNN7Z1REfc-MiP42QbsDuR3ou",
        "thumbnail": "assets/samples/wb2.webp"
      }
    ]
  },
  {
    "id": "event-opening",
    "title": "행사 오프닝·카운트다운",
    "create": true,
    "icon": "🎬",
    "description": "수련회와 행사의 시작을 여는 오프닝 영상이에요.",
    "videos": [
      {
        "code": "C1",
        "label": "카운트다운 · 1분 · 에너지",
        "driveId": "1ubl8SNOnne--GUOYAJ3MswEPtY8tdnR2",
        "thumbnail": "assets/samples/c1.webp"
      },
      {
        "code": "C2",
        "label": "1분 · 시네마틱 트레일러",
        "driveId": "1pfyeihtKeBOXNIsJbCHu5fZPR4899SUC",
        "thumbnail": "assets/samples/c2.webp"
      }
    ]
  },
  {
    "id": "mission",
    "title": "선교·봉사 보고",
    "create": true,
    "icon": "🤝",
    "description": "선교와 봉사활동의 이야기를 영상으로 보고해요.",
    "videos": [
      {
        "code": "D1",
        "label": "선교 보고 · 3분 · 다큐",
        "driveId": "1r7wmhaMpY7E4xIxBHaVUUdHgjQoYHsfj",
        "thumbnail": "assets/samples/d1.webp"
      },
      {
        "code": "D2",
        "label": "봉사활동 보고 · 1분 · 밝은 분위기",
        "driveId": "1k16wyL8wTQ3NqjAExDcJhs8vY_Be4CSX",
        "thumbnail": "assets/samples/d2.webp"
      }
    ]
  }
];

  const list = document.querySelector('#videos .types');
  if (!list) return;

  const dialog = document.createElement('dialog');
  dialog.className = 'sample-modal';
  dialog.setAttribute('aria-labelledby', 'sample-modal-title');
  dialog.setAttribute('aria-describedby', 'sample-modal-notice');
  dialog.innerHTML =
    '<div class="sample-head"><h3 id="sample-modal-title"></h3>' +
    '<button type="button" class="sample-close" aria-label="샘플 영상 닫기">×</button></div>' +
    '<p class="sample-notice" id="sample-modal-notice">예시 영상(AI 이미지 사용) · 실제 손님 작업이 아닌 예시예요<span class="sample-notice-sub">이 샘플은 따로 요청 없이 기본 설정으로만 만든 영상이에요. 실제 제작에서는 대작 카톡으로 원하시는 분위기, 음악, 문구, 꼭 넣고 싶은 장면을 알려 주시면 하나하나 반영해서 훨씬 더 우리 교회다운 영상으로 만들어 드려요.</span></p>' +
    '<div class="sample-tabs" role="tablist" aria-label="샘플 영상 선택"></div>' +
    '<div class="sample-player" id="sample-player" role="tabpanel"></div>';
  document.body.appendChild(dialog);

  const title = dialog.querySelector('#sample-modal-title');
  const tabs = dialog.querySelector('.sample-tabs');
  const player = dialog.querySelector('.sample-player');
  const closeButton = dialog.querySelector('.sample-close');
  let opener = null;
  let previousOverflow = '';

  function select(group, index, focus) {
    const video = group.videos[index];
    Array.from(tabs.children).forEach(function (tab, i) {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      if (i === index && focus) tab.focus();
    });
    const iframe = document.createElement('iframe');
    iframe.src = 'https://drive.google.com/file/d/' + encodeURIComponent(video.driveId) + '/preview';
    iframe.title = group.title + ' · ' + video.label + ' 샘플 영상';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    player.replaceChildren(iframe);
    if (group.videos.length > 1) player.setAttribute('aria-labelledby', 'sample-tab-' + index);
    else player.removeAttribute('aria-labelledby');
  }

  function open(group, button) {
    opener = button;
    title.textContent = group.title + ' · 샘플';
    tabs.replaceChildren();
    tabs.hidden = group.videos.length < 2;
    group.videos.forEach(function (video, index) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = 'sample-tab-' + index;
      tab.className = 'sample-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'sample-player');
      const img = document.createElement('img');
      img.src = video.thumbnail;
      img.alt = '';
      img.width = 1280;
      img.height = 720;
      img.loading = 'lazy';
      const label = document.createElement('span');
      label.textContent = video.label;
      tab.append(img, label);
      tab.addEventListener('click', function () { select(group, index, false); });
      tab.addEventListener('keydown', function (e) {
        let next = index;
        if (e.key === 'ArrowRight') next = (index + 1) % group.videos.length;
        else if (e.key === 'ArrowLeft') next = (index - 1 + group.videos.length) % group.videos.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = group.videos.length - 1;
        else return;
        e.preventDefault();
        select(group, next, true);
      });
      tabs.appendChild(tab);
    });
    select(group, 0, false);
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeButton.focus();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  closeButton.addEventListener('click', close);
  dialog.addEventListener('click', function (e) {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  dialog.addEventListener('close', function () {
    player.replaceChildren();
    document.body.style.overflow = previousOverflow;
    if (opener) opener.focus({ preventScroll: true });
  });

  videoSamples.forEach(function (group) {
    if (!group.videos || !group.videos.length) return;
    let card = Array.from(list.children).find(function (item) {
      const h = item.querySelector('h3');
      return h && h.textContent.trim() === group.title;
    });
    if (!card && group.create) {
      card = document.createElement('li');
      card.className = 'type';
      const icon = document.createElement('span');
      icon.className = 'ico';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = group.icon;
      const text = document.createElement('div');
      const h = document.createElement('h3');
      h.textContent = group.title;
      const p = document.createElement('p');
      p.textContent = group.description;
      text.append(h, p);
      card.append(icon, text);
      list.insertBefore(card, list.querySelector('.type.wide'));
    }
    if (!card) return;

    card.classList.add('has-samples');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sample-open';
    button.setAttribute('aria-haspopup', 'dialog');
    button.dataset.sample = group.id;
    const img = document.createElement('img');
    img.src = group.videos[0].thumbnail;
    img.alt = group.title + ' 예시 영상 장면';
    img.width = 1280;
    img.height = 720;
    img.loading = 'lazy';
    const label = document.createElement('span');
    label.className = 'sample-open-label';
    const play = document.createElement('span');
    play.setAttribute('aria-hidden', 'true');
    play.textContent = '▶';
    const caption = document.createElement('span');
    caption.textContent = '샘플 영상 보기';
    label.append(play, caption);
    button.append(img, label);
    button.addEventListener('click', function () { open(group, button); });
    card.appendChild(button);
  });
})();
