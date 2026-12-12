const showWordChat = (() => {
  // The German demo uses everyday examples. The other editions use their local Eloxy word catalogue.
  const editions = {
    de: {
      topic: "Wort im Kontext",
      instruction: "Welche Bedeutung passt?",
      next: "Nächste Übung →",
      finish: "Runde abschließen",
      summary: "Deine drei Wörter",
      again: "Wiederholen",
      yes: "Richtig.",
      correction: "Richtig ist „{}“.",
      rounds: [
        ["Die Schule erneuert ihre Computer {}. Jeden Monat ist ein anderer Raum an der Reihe.", "sukzessiv", ["gleichzeitig", "nach und nach", "vorsorglich"], 1, "Sukzessiv bedeutet Schritt für Schritt. Hier werden die Computer Raum für Raum erneuert."],
        ["Meine Gefühle vor dem Umzug sind {}. Ich freue mich auf die neue Stadt, aber der Abschied fällt mir schwer.", "ambivalent", ["besonders stark", "noch unklar", "zwiespältig"], 2, "Ambivalent sind die Gefühle, weil Vorfreude und Abschiedsschmerz gleichzeitig da sind."],
        ["Die Kritik am Entwurf blieb {}. Niemand konnte sagen, was genau verbessert werden sollte.", "diffus", ["unklar und unbestimmt", "streng und direkt", "ausführlich begründet"], 0, "Diffus heißt hier, dass die Kritik vage bleibt. Es fehlt ein konkreter Punkt, an dem man ansetzen kann."],
      ]
    },
    en: {
      topic: "Word in context",
      instruction: "Which meaning fits?",
      next: "Next exercise →",
      finish: "Finish the round",
      summary: "Your three words",
      again: "Try again",
      yes: "Correct.",
      correction: "The correct answer is “{}”.",
      rounds: [
        ["The deadline gives us some {} if the train is late.", "leeway", ["an obligation", "room to adjust", "a warning"], 1, "Leeway gives you flexibility. Here, a delay would still leave enough time to meet the deadline."],
        ["The rain brought a welcome {} from the heat.", "respite", ["a sudden increase", "a lasting change", "a short break"], 2, "Respite is a temporary relief from something difficult, such as a spell of intense heat."],
        ["The family reached an {} over who should keep the house.", "impasse", ["a deadlock", "a compromise", "a misunderstanding"], 0, "At an impasse, neither side can make progress."],
      ]
    },
    fr: {
      topic: "Un mot en contexte",
      instruction: "Quel sens convient ici ?",
      next: "Exercice suivant →",
      finish: "Terminer la série",
      summary: "Tes trois mots",
      again: "Recommencer",
      yes: "Exact.",
      correction: "La bonne réponse est « {} ».",
      rounds: [
        ["Entre « je viendrai » et « j’essaierai de venir », il y a une {} importante.", "nuance", ["un doute", "une différence subtile", "une contradiction"], 1, "Une nuance est une différence légère de sens. Ici, la seconde formule exprime un engagement moins ferme."],
        ["La pluie nous a laissé un {} juste assez long pour rentrer le linge.", "répit", ["un imprévu", "une reprise", "une courte pause"], 2, "Un répit est un moment de soulagement ou d’interruption. Ici, la pluie a cessé un instant."],
        ["Un {} de dix minutes entre nos montres expliquait le rendez-vous manqué.", "écart", ["une différence", "une estimation", "une avance prévue"], 0, "Un écart est une différence entre deux valeurs. Ici, les montres n’indiquent pas la même heure."],
      ]
    },
    es: {
      topic: "Palabra en contexto",
      instruction: "¿Qué significado encaja?",
      next: "Siguiente ejercicio →",
      finish: "Terminar la ronda",
      summary: "Tus tres palabras",
      again: "Repetir",
      yes: "Correcto.",
      correction: "La respuesta correcta es «{}».",
      rounds: [
        ["Contestó con {} incluso cuando le cambiaron la pregunta.", "aplomo", ["prisa", "seguridad y serenidad", "indiferencia"], 1, "Actuar con aplomo es mantener la calma y la seguridad incluso ante un imprevisto."],
        ["Una marca en el marco fue el primer {} de que habían movido el cuadro.", "indicio", ["una certeza", "una causa", "una pista"], 2, "Un indicio es una señal que permite deducir algo. La marca sugiere que alguien movió el cuadro."],
        ["Mi único {} es que el presupuesto no incluye el transporte.", "reparo", ["una objeción", "una propuesta", "una garantía"], 0, "Un reparo es una objeción o reserva. Aquí se señala un coste que falta en el presupuesto."],
      ]
    },
    it: {
      topic: "Una parola nel contesto",
      instruction: "Quale significato è corretto?",
      next: "Esercizio successivo →",
      finish: "Concludi la sessione",
      summary: "Le tue tre parole",
      again: "Ricomincia",
      yes: "Esatto.",
      correction: "La risposta corretta è «{}».",
      rounds: [
        ["Ha raccontato il fatto con {}, senza rivelare i nomi.", "riserbo", ["fretta", "discrezione", "incertezza"], 1, "Parlare con riserbo significa scegliere con cura ciò che si rivela. Qui la persona evita di fare nomi."],
        ["La nuova proposta lascia uno {} per riprendere la trattativa.", "spiraglio", ["un limite", "un accordo definitivo", "una piccola possibilità"], 2, "In senso figurato, uno spiraglio è una possibilità che si apre. La trattativa può riprendere."],
        ["Per una {} avevo segnato giugno invece di luglio.", "svista", ["un errore di distrazione", "una scelta deliberata", "un cambiamento di programma"], 0, "Una svista è un errore involontario dovuto a un momento di disattenzione."],
      ]
    },
  };

  const chat = document.getElementById('wortprobe');
  const prompt = document.getElementById('chat-prompt');
  const replies = document.getElementById('chat-replies');
  const answerBox = document.getElementById('chat-answer-box');
  const feedback = document.getElementById('chat-feedback');
  const next = document.getElementById('chat-next');
  const pair = chat.querySelector('.chat-pair');
  const cover = chat.querySelector('.chat-cover');
  const summary = document.getElementById('chat-summary');
  let edition;
  let index;

  function render() {
    chat.classList.remove('chat-finished');
    pair.inert = false;
    cover.hidden = true;
    chat.setAttribute('aria-labelledby', 'chat-prompt');
    const [sentence, word, meanings, correct, explanation] = edition.rounds[index];
    document.getElementById('chat-count').textContent = (index + 1) + ' / ' + edition.rounds.length;
    const [before, after] = sentence.split('{}');
    const mark = document.createElement('mark');
    mark.textContent = word;
    prompt.replaceChildren(before, mark, after);
    feedback.textContent = '';
    feedback.classList.remove('arrive');
    next.hidden = true;
    next.textContent = index === edition.rounds.length - 1 ? edition.finish : edition.next;
    replies.replaceChildren();

    meanings.forEach((meaning, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chat-reply';
      const label = document.createElement('span');
      label.textContent = meaning;
      button.append(answerBox.content.cloneNode(true), label);
      button.onclick = event => {
        for (const reply of replies.children) reply.disabled = true;
        replies.children[correct].classList.add('correct');
        if (i !== correct) button.classList.add('incorrect');
        const result = i === correct ? edition.yes : edition.correction.replace('{}', meanings[correct]);
        feedback.textContent = result + ' ' + explanation;
        feedback.classList.add('arrive');
        next.hidden = false;
        if (event.detail === 0) next.focus({preventScroll: true});
      };
      replies.append(button);
    });
  }

  next.onclick = () => {
    if (!cover.hidden) {
      index = 0;
    } else if (index === edition.rounds.length - 1) {
      summary.textContent = edition.summary;
      cover.querySelector('ul').replaceChildren(...edition.rounds.map(round => {
        const word = document.createElement('li');
        word.textContent = round[1];
        return word;
      }));
      feedback.textContent = '';
      next.textContent = edition.again;
      pair.inert = true;
      cover.hidden = false;
      chat.setAttribute('aria-labelledby', 'chat-summary');
      chat.classList.add('chat-finished');
      summary.focus({preventScroll: true});
      return;
    } else {
      index += 1;
    }
    render();
    prompt.focus({preventScroll: true});
  };

  return language => {
    if (edition === editions[language]) return;
    edition = editions[language];
    document.getElementById('chat-topic').textContent = edition.topic;
    document.getElementById('chat-instruction').textContent = edition.instruction;
    index = 0;
    render();
    chat.hidden = false;
  };
})();
