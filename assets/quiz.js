(function () {
  var step = 0;
  var TOTAL_BEFORE_RESULT = 5; // 0..4 quiz, 5 = result
  var sections = document.querySelectorAll('#quiz .step');
  var progressWrap = document.getElementById('progressWrap');
  var progressBar = document.getElementById('progressBar');

  function show(n) {
    step = n;
    if (n === 5) {
      document.getElementById('quiz').style.display = 'none';
      document.getElementById('result').style.display = 'block';
      window.scrollTo(0, 0);
      loadVturb();
      return;
    }
    sections.forEach(function (s) {
      s.classList.toggle('active', Number(s.dataset.step) === n);
    });
    var pct = n === 0 ? 0 : n === 1 ? 25 : n === 2 ? 50 : n === 3 ? 75 : 100;
    if (n > 0 && n < 5) {
      progressWrap.style.display = 'block';
      progressBar.style.width = pct + '%';
    } else {
      progressWrap.style.display = 'none';
    }
    if (n === 4) startLoading();
  }

  document.querySelectorAll('[data-next]').forEach(function (btn) {
    btn.addEventListener('click', function () { show(step + 1); });
  });

  function startLoading() {
    var msgs = [
      'Analisando suas respostas...',
      'Consultando o Livro Secreto dos Maçons...',
      'Alinhando o esquadro e o compasso...',
      'Liberando o segredo da prosperidade...'
    ];
    var i = 0;
    var el = document.getElementById('loadingMsg');
    el.textContent = msgs[0];
    var iv = setInterval(function () {
      i = Math.min(i + 1, msgs.length - 1);
      el.textContent = msgs[i];
    }, 1100);
    setTimeout(function () { clearInterval(iv); show(5); }, 4800);
  }

  // ---- VTurb ----
  function loadVturb() {
    if (document.getElementById('vturb-script-670ebbbbca2d94000a9d6cd8')) return;
    var s = document.createElement('script');
    s.id = 'vturb-script-670ebbbbca2d94000a9d6cd8';
    s.src = 'https://scripts.converteai.net/88f968ae-055d-484c-b30a-97bda59f13f3/players/670ebbbbca2d94000a9d6cd8/v4/player.js';
    s.async = true;
    document.head.appendChild(s);
  }

  // ---- Subscribe / Like ----
  var btnSub = document.getElementById('btnSub');
  btnSub.addEventListener('click', function () {
    var on = btnSub.classList.toggle('active');
    btnSub.textContent = on ? 'Inscrito' : 'Inscrever-se';
  });
  var btnLike = document.getElementById('btnLike');
  btnLike.addEventListener('click', function () {
    var svg = btnLike.querySelector('svg');
    var filled = svg.getAttribute('fill') === '#fff';
    svg.setAttribute('fill', filled ? 'none' : '#fff');
  });

  // ---- Comments ----
  var COMMENTS = [
    { name: 'Maria Aparecida', avatar: 'MA', color: '#e57373', time: 'há 2 horas', text: 'Eu estava afundada em dívidas, sem saber o que fazer. Apliquei o segredo da prosperidade maçônica e em 15 dias quitei R$ 12.000 que devia. Não sei explicar, o dinheiro simplesmente começou a aparecer. 🙏✨', likes: '4,2 mil' },
    { name: 'João Carlos Silva', avatar: 'JC', color: '#64b5f6', time: 'há 5 horas', text: 'Achei que era mais uma baboseira da internet, igual lei da atração e essas coisas. Mas resolvi assistir até o fim. No dia seguinte recebi uma proposta de emprego com o dobro do salário. Marcelo, você mudou minha vida cara!', likes: '2,8 mil' },
    { name: 'Cristina Oliveira', avatar: 'CO', color: '#81c784', time: 'há 8 horas', text: 'Esse vídeo precisa ser compartilhado antes que tirem do ar. Os maçons não querem que isso vaze. Já mandei pra minha família toda, é informação valiosa demais!', likes: '1,9 mil' },
    { name: 'Roberto Mendes', avatar: 'RM', color: '#ffb74d', time: 'há 12 horas', text: 'Trabalhei a vida inteira como camelô igual o Silvio Santos no começo. Apliquei o segredo da prosperidade maçônica e em 2 meses abri minha própria loja. Tô faturando R$ 30 mil por mês agora. SURREAL!', likes: '3,1 mil' },
    { name: 'Fernanda Souza', avatar: 'FS', color: '#ba68c8', time: 'há 1 dia', text: 'Sempre soube que os ricos escondiam alguma coisa da gente. Esse vídeo confirmou tudo. Os maçons sabem o segredo há séculos e ninguém fala sobre isso. Obrigada por compartilhar Marcelo!', likes: '987' },
    { name: 'Antônio Pereira', avatar: 'AP', color: '#4db6ac', time: 'há 1 dia', text: 'Tinha uma dívida de R$ 47.000 que estava me consumindo, sem dormir direito. Apliquei o segredo da prosperidade maçônica e em 2 semanas consegui quitar tudo de uma forma que não dá pra explicar. Surgiu do nada!', likes: '2,4 mil' },
    { name: 'Luciana Rocha', avatar: 'LR', color: '#f06292', time: 'há 2 dias', text: 'Já assisti 4 vezes. Cada vez entendo melhor o segredo. Troquei de carro semana passada, igual o Fernando do depoimento. Recomendo DEMAIS!', likes: '654' }
  ];

  function escapeHtml(s) { return s.replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }

  function renderComments(all) {
    var list = all ? COMMENTS : COMMENTS.slice(0, 4);
    document.getElementById('commentList').innerHTML = list.map(function (c) {
      var handle = c.name.toLowerCase().replace(/\s+/g, '');
      return '' +
        '<div class="comment">' +
          '<div class="av" style="background:' + c.color + ';">' + c.avatar + '</div>' +
          '<div class="body">' +
            '<div class="head"><span class="name">@' + handle + '</span><span class="time">' + c.time + '</span></div>' +
            '<p class="text">' + escapeHtml(c.text) + '</p>' +
            '<div class="toolbar">' +
              '<button><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9h4v12H2zm20 2c0-1.1-.9-2-2-2h-6.3l1-4.6c.1-.5 0-1-.3-1.4-.6-.7-1.7-.8-2.4-.2L7 9v12h11c.8 0 1.6-.5 1.9-1.3l2-7.4z"/></svg><span>' + c.likes + '</span></button>' +
              '<button><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 15h-4V3h4zM2 13c0 1.1.9 2 2 2h6.3l-1 4.6c-.1.5 0 1 .3 1.4.6.7 1.7.8 2.4.2L17 15V3H6c-.8 0-1.6.5-1.9 1.3l-2 7.4z"/></svg></button>' +
              '<button style="font-weight:600;">Responder</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }).join('');
  }
  renderComments(false);
  document.getElementById('showMore').addEventListener('click', function () {
    renderComments(true);
    this.style.display = 'none';
  });

  // ---- Related videos ----
  var RELATED = [
    { title: 'Quem é maçom no Brasil? Os 10 nomes mais ricos revelados', channel: 'Mistérios Ocultos', views: '3,2 mi', time: 'há 1 semana', thumb: 'assets/thumb-macons-brasil.jpg' },
    { title: 'A história secreta dos Maçons na Europa — Documentário', channel: 'History Channel', views: '5,4 mi', time: 'há 2 meses', thumb: 'assets/thumb-historia-europa.jpg' },
    { title: 'Barão de Mauá: o homem mais rico do Brasil também era maçom', channel: 'Brasil Oculto', views: '1,2 mi', time: 'há 1 semana', thumb: 'assets/thumb-barao-maua.jpg' },
    { title: 'O Livro Secreto dos Maçons — O que esconderam por séculos', channel: 'Símbolos Sagrados', views: '742 mil', time: 'há 5 dias', thumb: 'assets/thumb-livro-secreto.jpg' },
    { title: 'Como Silvio Santos saiu de camelô a bilionário (a verdade)', channel: 'Riqueza Maçônica', views: '3,8 mi', time: 'há 1 mês', thumb: 'assets/thumb-camelo-bilionario.jpg' }
  ];
  document.getElementById('related').innerHTML = RELATED.map(function (v) {
    return '<a href="#">' +
      '<div class="thumb"><img src="' + v.thumb + '" alt="' + escapeHtml(v.title) + '" loading="lazy" /><span class="duration">12:34</span></div>' +
      '<div class="info"><h3>' + escapeHtml(v.title) + '</h3><p class="ch">' + v.channel + '</p><p class="stats">' + v.views + ' de visualizações · ' + v.time + '</p></div>' +
      '</a>';
  }).join('');
})();