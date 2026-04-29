const QUESTIONS = [
  {
    q: "Türk edebiyatının ilk yazılı eseri sayılan Orhun Yazıtları kaçıncı yüzyılda dikilmiştir?",
    options: ["6. yüzyıl", "7. yüzyıl", "8. yüzyıl", "9. yüzyıl"],
    correct: 2,
    explanation: "Kül Tigin (732), Bilge Kağan (735) ve Tonyukuk (720–725) yazıtları 8. yüzyılda Göktürk alfabesiyle dikilmiştir."
  },
  {
    q: "Aşağıdakilerden hangisi ilk Türk romanı olarak kabul edilir?",
    options: ["İntibah — Namık Kemal", "Sergüzeşt — Sami Paşazade Sezai", "Taaşşuk-ı Talat ve Fitnat — Şemsettin Sami", "Çalıkuşu — Reşat Nuri Güntekin"],
    correct: 2,
    explanation: "Şemsettin Sami'nin 1872'de yayımladığı <em>Taaşşuk-ı Talat ve Fitnat</em>, ilk Türk romanı kabul edilir."
  },
  {
    q: "1941'de yayımlanan <em>Garip</em> kitabının yazarlarından <strong>biri değildir</strong>?",
    options: ["Orhan Veli Kanık", "Oktay Rifat", "Melih Cevdet Anday", "Cahit Sıtkı Tarancı"],
    correct: 3,
    explanation: "Garip akımının üç kurucusu Orhan Veli, Oktay Rifat ve Melih Cevdet Anday'dır. Cahit Sıtkı Tarancı bu akımın dışındadır."
  },
  {
    q: "1911'de yayımlanan, sade Türkçe çağrısı yapan <em>Yeni Lisan</em> makalesini kim yazmıştır?",
    options: ["Ziya Gökalp", "Ali Canip Yöntem", "Ömer Seyfettin", "Halit Ziya Uşaklıgil"],
    correct: 2,
    explanation: "<em>Genç Kalemler</em> dergisinin ilk sayısında yayımlanan <em>Yeni Lisan</em> yazısı Ömer Seyfettin'e aittir."
  },
  {
    q: "Aşağıdaki eserlerden hangisi Halit Ziya Uşaklıgil'e aittir?",
    options: ["Yaban", "Aşk-ı Memnu", "Kürk Mantolu Madonna", "Çalıkuşu"],
    correct: 1,
    explanation: "<em>Aşk-ı Memnu</em> (1900), Servet-i Fünun döneminin ve Türk romanının erken başyapıtlarındandır."
  },
  {
    q: "Aşağıdaki şairlerden hangisi <strong>Beş Hececiler</strong> topluluğunun bir üyesi <strong>değildir</strong>?",
    options: ["Faruk Nafiz Çamlıbel", "Yusuf Ziya Ortaç", "Halit Fahri Ozansoy", "Yahya Kemal Beyatlı"],
    correct: 3,
    explanation: "Beş Hececiler: Faruk Nafiz, Yusuf Ziya, Halit Fahri, Orhan Seyfi ve Enis Behiç. Yahya Kemal Beyatlı bu topluluğun dışında, aruzla yazmaya devam eden bir şairdir."
  },
  {
    q: "Modern Türk romanının deneysel başyapıtı sayılan <em>Tutunamayanlar</em>'ın yazarı kimdir?",
    options: ["Yusuf Atılgan", "Oğuz Atay", "Bilge Karasu", "Ferit Edgü"],
    correct: 1,
    explanation: "<em>Tutunamayanlar</em> (1971/72), Oğuz Atay'ın yazdığı, modern Türk romanının dönüm noktalarından biridir."
  },
  {
    q: "Tanzimat'ın ikinci kuşağında \"sanat sanat içindir\" anlayışını benimseyen yazar hangisidir?",
    options: ["Namık Kemal", "Şinasi", "Recaizade Mahmut Ekrem", "Ziya Paşa"],
    correct: 2,
    explanation: "Recaizade Mahmut Ekrem, Tanzimat'ın ikinci kuşağında yer alır ve sanatın bireysel-estetik yönüne ağırlık verir."
  },
  {
    q: "İkinci Yeni akımının önde gelen şairlerinden biri hangisidir?",
    options: ["Faruk Nafiz Çamlıbel", "Cemal Süreya", "Mehmet Âkif Ersoy", "Tevfik Fikret"],
    correct: 1,
    explanation: "Cemal Süreya, İlhan Berk, Edip Cansever, Turgut Uyar ve Sezai Karakoç İkinci Yeni'nin temel isimleridir."
  },
  {
    q: "1901'de Servet-i Fünun dergisinin kapatılmasına yol açan yazıyı kim kaleme almıştır?",
    options: ["Tevfik Fikret", "Cenap Şahabettin", "Halit Ziya Uşaklıgil", "Hüseyin Cahit Yalçın"],
    correct: 3,
    explanation: "Hüseyin Cahit Yalçın'ın <em>Edebiyat ve Hukuk</em> başlıklı yazısı, II. Abdülhamid yönetimince tehlikeli bulundu ve dergi kapatıldı."
  },
  {
    q: "<em>Beş Şehir</em> hangi türde bir eserdir ve kime aittir?",
    options: ["Roman — Yakup Kadri Karaosmanoğlu", "Gezi yazısı — Ahmet Hamdi Tanpınar", "Anı — Halide Edip Adıvar", "Hikâye — Sait Faik Abasıyanık"],
    correct: 1,
    explanation: "<em>Beş Şehir</em> (1946), Tanpınar'ın Ankara, Erzurum, Konya, Bursa ve İstanbul üzerine yazdığı modern Türk gezi yazısının başyapıtıdır."
  },
  {
    q: "Modern Türk hikâyesinin kurucusu sayılan yazar kimdir?",
    options: ["Sait Faik Abasıyanık", "Ömer Seyfettin", "Memduh Şevket Esendal", "Ahmet Mithat Efendi"],
    correct: 1,
    explanation: "Ömer Seyfettin (1884–1920), olay hikâyesinin Türkçedeki ustası ve modern Türk hikâyesinin kurucusu sayılır."
  }
];

const VERDICTS = [
  { min: 11, text: "Olağanüstü — bir öğretmen, bir kitapçı veya bir edebiyatçı kadar bilgilisin." },
  { min: 9,  text: "Çok iyi. Türk edebiyatına gerçekten ilgilisin." },
  { min: 7,  text: "Fena değil. Birkaç sayfayı tekrar okuyabilirsin." },
  { min: 4,  text: "Başlangıç sayılabilir. Defteri baştan okumanın tam zamanı." },
  { min: 0,  text: "İlk sınav her zaman böyledir. Defteri okumak, ikincisinde fark yaratacak." }
];

const state = {
  index: 0,
  score: 0,
  answered: false
};

const els = {};

function $(id) { return document.getElementById(id); }

function init() {
  els.progress = $("quiz-progress");
  els.question = $("quiz-question");
  els.options = $("quiz-options");
  els.feedback = $("quiz-feedback");
  els.score = $("quiz-score");
  els.next = $("quiz-next");
  els.questionView = $("quiz-question-view");
  els.resultView = $("quiz-result-view");
  els.resultScore = $("result-score");
  els.resultVerdict = $("result-verdict");
  els.restart = $("quiz-restart");

  els.next.addEventListener("click", handleNext);
  els.restart.addEventListener("click", restart);

  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[state.index];
  state.answered = false;

  els.progress.textContent = `Soru ${state.index + 1} / ${QUESTIONS.length}`;
  els.question.innerHTML = q.q;
  els.options.innerHTML = "";
  els.feedback.hidden = true;
  els.feedback.textContent = "";
  els.next.disabled = true;
  els.next.textContent = state.index === QUESTIONS.length - 1 ? "Sonucu Gör" : "Sonraki Soru";

  q.options.forEach((opt, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "quiz__option";
    btn.type = "button";
    btn.dataset.index = String(idx);
    btn.innerHTML = `<span class="quiz__option-letter" aria-hidden="true">${String.fromCharCode(65 + idx)}.</span>${opt}`;
    btn.addEventListener("click", () => handleAnswer(idx));
    li.appendChild(btn);
    els.options.appendChild(li);
  });

  els.score.textContent = `Skor: ${state.score}`;
}

function handleAnswer(selected) {
  if (state.answered) return;
  state.answered = true;

  const q = QUESTIONS[state.index];
  const buttons = els.options.querySelectorAll("button");
  buttons.forEach(b => { b.disabled = true; });

  const correctIdx = q.correct;
  buttons[correctIdx].dataset.state = "correct";
  if (selected !== correctIdx) {
    buttons[selected].dataset.state = "wrong";
  } else {
    state.score += 1;
  }

  els.feedback.innerHTML = (selected === correctIdx ? "<strong>Doğru.</strong> " : "<strong>Yanlış.</strong> ") + q.explanation;
  els.feedback.hidden = false;
  els.next.disabled = false;
  els.score.textContent = `Skor: ${state.score}`;
  els.next.focus();
}

function handleNext() {
  if (state.index < QUESTIONS.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  els.questionView.hidden = true;
  els.resultView.hidden = false;
  els.resultScore.textContent = `${state.score} / ${QUESTIONS.length}`;
  const verdict = VERDICTS.find(v => state.score >= v.min);
  els.resultVerdict.textContent = verdict ? verdict.text : "";
  els.restart.focus();
}

function restart() {
  state.index = 0;
  state.score = 0;
  state.answered = false;
  els.questionView.hidden = false;
  els.resultView.hidden = true;
  renderQuestion();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
