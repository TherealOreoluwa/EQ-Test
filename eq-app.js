/**
 * EQ App – orchestrates the test UI flow.
 */
(function () {
  'use strict';

  // ── state ──────────────────────────────────────────────────────────
  var currentQuestion = 0;
  var answers = []; // { questionIndex, value }[]
  var questions = typeof EQ_QUESTIONS !== 'undefined' ? EQ_QUESTIONS : [];
  var categories = typeof EQ_CATEGORIES !== 'undefined' ? EQ_CATEGORIES : [];
  var options = typeof EQ_OPTIONS !== 'undefined' ? EQ_OPTIONS : [];

  // ── DOM refs ───────────────────────────────────────────────────────
  var screens = {
    welcome: document.getElementById('welcome'),
    test: document.getElementById('test'),
    results: document.getElementById('results'),
  };

  var els = {
    startBtn: document.getElementById('startBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    retakeBtn: document.getElementById('retakeBtn'),
    shareBtn: document.getElementById('shareBtn'),
    questionCounter: document.getElementById('questionCounter'),
    categoryLabel: document.getElementById('categoryLabel'),
    progressFill: document.getElementById('progressFill'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    dominantIcon: document.getElementById('dominantIcon'),
    dominantName: document.getElementById('dominantName'),
    dominantDescription: document.getElementById('dominantDescription'),
    blendNote: document.getElementById('blendNote'),
    dominantEyebrow: document.getElementById('dominantEyebrow'),
    categoryResults: document.getElementById('categoryResults'),
    insightsArea: document.getElementById('insightsArea'),
  };

  // ── helpers ────────────────────────────────────────────────────────
  function showScreen(name) {
    Object.keys(screens).forEach(function (k) {
      screens[k].classList.toggle('active', k === name);
    });
    window.scrollTo(0, 0);
  }

  function getAnswer(qIndex) {
    for (var i = 0; i < answers.length; i++) {
      if (answers[i].questionIndex === qIndex) return answers[i].value;
    }
    return null;
  }

  function setAnswer(qIndex, value) {
    for (var i = 0; i < answers.length; i++) {
      if (answers[i].questionIndex === qIndex) {
        answers[i].value = value;
        return;
      }
    }
    answers.push({ questionIndex: qIndex, value: value });
  }

  // ── render question ────────────────────────────────────────────────
  function renderQuestion() {
    var q = questions[currentQuestion];
    var cat = categories.find(function (c) { return c.id === q.category; });

    els.questionCounter.textContent =
      'Question ' + (currentQuestion + 1) + ' of ' + questions.length;
    els.categoryLabel.textContent = cat ? cat.name : '';
    els.progressFill.style.width =
      ((currentQuestion / questions.length) * 100) + '%';
    els.questionText.textContent = q.text;

    // Force re-trigger animation
    els.questionText.style.animation = 'none';
    void els.questionText.offsetHeight;
    els.questionText.style.animation = '';

    var selected = getAnswer(currentQuestion);
    var html = '';
    var letters = ['A', 'B', 'C', 'D', 'E'];
    options.forEach(function (opt, i) {
      var cls = selected === opt.value ? ' selected' : '';
      html +=
        '<button class="option-btn' + cls + '" data-value="' + opt.value + '">' +
          '<span class="option-letter">' + letters[i] + '</span>' +
          '<span>' + opt.label + '</span>' +
        '</button>';
    });
    els.optionsContainer.innerHTML = html;

    // button states
    els.prevBtn.disabled = currentQuestion === 0;
    updateNextBtn();
  }

  function updateNextBtn() {
    var hasAnswer = getAnswer(currentQuestion) !== null;
    els.nextBtn.disabled = !hasAnswer;
    if (currentQuestion === questions.length - 1) {
      els.nextBtn.textContent = hasAnswer ? 'See Results' : 'Next →';
    } else {
      els.nextBtn.textContent = 'Next →';
    }
  }

  // ── render results ─────────────────────────────────────────────────
  function renderResults() {
    var results = EQEngine.calculateResults(answers, questions, categories);
    var dom = results.dominant;

    if (dom) {
      // Dominant style hero
      els.dominantEyebrow.textContent = 'Your Dominant Style';
      els.dominantIcon.textContent = dom.icon;
      els.dominantName.textContent = dom.name;
      els.dominantName.style.color = dom.color;
      els.dominantDescription.textContent = dom.description;

      if (results.blend) {
        els.blendNote.textContent =
          'You also show a strong blend of ' + results.blend.icon + ' ' + results.blend.name + '.';
        els.blendNote.style.display = '';
      } else {
        els.blendNote.style.display = 'none';
      }
    } else {
      // Balanced profile — no single style stands out
      els.dominantEyebrow.textContent = 'Your Result';
      els.dominantIcon.textContent = '⚖️';
      els.dominantName.textContent = 'A balanced profile';
      els.dominantName.style.color = '';
      els.dominantDescription.textContent =
        'You rated the styles fairly evenly, so no single one stands out. The breakdown below still shows where you leaned most.';
      els.blendNote.style.display = 'none';
    }

    // Style breakdown cards (ranked by total)
    var cardsHtml = '';
    results.groups.forEach(function (g, i) {
      var isDominant = dom && g.id === dom.id;
      cardsHtml +=
        '<div class="category-card' + (isDominant ? ' dominant' : '') + '" style="animation-delay:' + (i * .08) + 's">' +
          '<div class="cat-header">' +
            '<span class="cat-name">' + g.icon + ' ' + g.name + '</span>' +
            '<span class="cat-score" style="color:' + g.color + '">' + g.pct + '%<small>' + g.total + '/' + g.max + ' pts</small></span>' +
          '</div>' +
          '<div class="cat-bar">' +
            '<div class="cat-bar-fill" style="width:0%;background:' + g.color + '" data-target="' + g.barPct + '"></div>' +
          '</div>' +
        '</div>';
    });
    els.categoryResults.innerHTML = cardsHtml;

    // Animate bars after a beat
    setTimeout(function () {
      var fills = document.querySelectorAll('.cat-bar-fill');
      fills.forEach(function (el) {
        el.style.width = el.dataset.target + '%';
      });
    }, 200);

    // Insights
    var insightsHtml = '<h3>What This Means</h3>';
    results.insights.forEach(function (ins, i) {
      insightsHtml +=
        '<div class="insight-item" style="animation-delay:' + (i * .12) + 's">' +
          '<span class="insight-icon">' + ins.icon + '</span>' +
          '<div class="insight-text">' +
            '<strong>' + ins.title + '</strong>' +
            '<p>' + ins.text + '</p>' +
          '</div>' +
        '</div>';
    });
    els.insightsArea.innerHTML = insightsHtml;
  }

  // ── events ─────────────────────────────────────────────────────────
  if (els.startBtn) {
    els.startBtn.addEventListener('click', function () {
      showScreen('test');
      renderQuestion();
    });
  }

  if (els.optionsContainer) {
    els.optionsContainer.addEventListener('click', function (e) {
      var btn = e.target.closest('.option-btn');
      if (!btn) return;
      var val = parseInt(btn.dataset.value, 10);
      setAnswer(currentQuestion, val);

      // Visual feedback
      els.optionsContainer.querySelectorAll('.option-btn').forEach(function (b) {
        b.classList.remove('selected');
      });
      btn.classList.add('selected');
      updateNextBtn();

      // Auto-advance after short delay
      setTimeout(function () {
        if (currentQuestion < questions.length - 1) {
          currentQuestion++;
          renderQuestion();
        } else {
          updateNextBtn();
        }
      }, 300);
    });
  }

  if (els.nextBtn) {
    els.nextBtn.addEventListener('click', function () {
      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        showScreen('results');
        renderResults();
      }
    });
  }

  if (els.prevBtn) {
    els.prevBtn.addEventListener('click', function () {
      if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
      }
    });
  }

  if (els.retakeBtn) {
    els.retakeBtn.addEventListener('click', function () {
      currentQuestion = 0;
      answers = [];
      showScreen('test');
      renderQuestion();
    });
  }

  if (els.shareBtn) {
    els.shareBtn.addEventListener('click', function () {
      var text = 'I just completed an Emotional Intelligence Assessment! Check it out.';
      if (navigator.share) {
        navigator.share({ title: 'My EQ Results', text: text });
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () {
          els.shareBtn.textContent = 'Copied!';
          setTimeout(function () {
            els.shareBtn.textContent = 'Share Results';
          }, 2000);
        });
      }
    });
  }
})();
