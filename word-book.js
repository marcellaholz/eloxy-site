// The demo lives only in this page. Closing the book starts a fresh round.
const setWordBookLanguage = (() => {
  const editions = {
    de: {
      start: 'Jetzt ausprobieren', close: 'Schließen', next: 'Nächstes Wort', done: 'Fertig', yes: 'Genau!',
      cards: [
        ['Wie antwortet Mia?', '„Immer das letzte Wort, oder?“ Mia grinst. „Das vorletzte kann ich dir anbieten.“', ['Geduldig', 'Schlagfertig'], 1, 'Schlagfertig ist, wer im richtigen Moment eine witzige Antwort parat hat.'],
        ['Was zeigt Ben?', 'Lea möchte über ihren Kummer reden. Ben wartet, bis sie unter vier Augen sind.', ['Fingerspitzengefühl', 'Ehrgeiz'], 0, 'Fingerspitzengefühl heißt, zu spüren, was jemand gerade braucht.'],
        ['Was spricht aus Noras Worten?', 'Der erste Pfannkuchen ist angebrannt. Nora gibt Butter in die Pfanne. „Der nächste wird was.“', ['Erleichterung', 'Zuversicht'], 1, 'Zuversicht ist das Vertrauen, dass etwas gut werden kann.']
      ]
    },
    en: {
      start: 'Try it now', close: 'Close', next: 'Next word', done: 'Done', yes: 'Exactly!',
      cards: [
        ['How does Mia come across?', '“Always need the last word?” Mia grins. “You can have the one before it.”', ['Patient', 'Quick-witted'], 1, 'Someone quick-witted can think of a clever reply on the spot.'],
        ['What does Ben show?', 'Lea wants to talk about something upsetting. Ben waits until they have a moment alone.', ['Tact', 'Ambition'], 0, 'Tact is a feel for what to say or do without embarrassing someone.'],
        ['What do Nora’s words express?', 'The first pancake burns. Nora adds some butter. “The next one will turn out well.”', ['Relief', 'Optimism'], 1, 'Optimism means expecting that things can turn out well.']
      ]
    },
    fr: {
      start: 'Essayer maintenant', close: 'Fermer', next: 'Mot suivant', done: 'Terminer', yes: 'Exactement !',
      cards: [
        ['Que montre Mia ?', '« Tu veux toujours avoir le dernier mot ? » Mia sourit. « Je peux te laisser l’avant-dernier. »', ['De la patience', 'De la répartie'], 1, 'Avoir de la répartie, c’est trouver une réponse vive et bien tournée sur le moment.'],
        ['De quoi Ben fait-il preuve ?', 'Léa veut lui parler de ce qui la tracasse. Ben attend qu’ils soient seuls.', ['De tact', 'D’ambition'], 0, 'Avoir du tact, c’est sentir comment agir sans mettre l’autre mal à l’aise.'],
        ['Que traduisent les mots de Nora ?', 'La première crêpe a brûlé. Nora ajoute du beurre. « La prochaine sera réussie. »', ['Du soulagement', 'De l’optimisme'], 1, 'L’optimisme, c’est croire que les choses peuvent bien se passer.']
      ]
    },
    es: {
      start: 'Pruébalo ahora', close: 'Cerrar', next: 'Siguiente palabra', done: 'Terminar', yes: '¡Exacto!',
      cards: [
        ['¿Cómo responde Mía?', '«¿Siempre tienes que tener la última palabra?» Mía sonríe. «Te puedo dejar la penúltima».', ['Con paciencia', 'Con ingenio'], 1, 'Responder con ingenio es encontrar una réplica ocurrente en el momento.'],
        ['¿Qué demuestra Ben?', 'Lea quiere contarle algo que le preocupa. Ben espera a que estén a solas.', ['Tacto', 'Ambición'], 0, 'Tener tacto es saber cómo actuar sin incomodar a la otra persona.'],
        ['¿Qué expresan las palabras de Nora?', 'La primera tortita se ha quemado. Nora añade mantequilla. «La próxima me saldrá bien».', ['Alivio', 'Optimismo'], 1, 'El optimismo es la confianza en que las cosas pueden salir bien.']
      ]
    },
    it: {
      start: 'Prova ora', close: 'Chiudi', next: 'Parola successiva', done: 'Fine', yes: 'Esatto!',
      cards: [
        ['Come risponde Mia?', '«Devi sempre avere l’ultima parola?» Mia sorride. «Se vuoi, ti lascio la penultima».', ['Con pazienza', 'Con prontezza'], 1, 'Rispondere con prontezza significa trovare subito la battuta adatta.'],
        ['Che cosa dimostra Ben?', 'Lea vuole raccontargli una cosa che la preoccupa. Ben aspetta che siano soli.', ['Tatto', 'Ambizione'], 0, 'Avere tatto significa capire come comportarsi senza mettere l’altra persona a disagio.'],
        ['Che cosa esprimono le parole di Nora?', 'La prima crêpe si è bruciata. Nora aggiunge del burro. «La prossima verrà bene».', ['Sollievo', 'Ottimismo'], 1, 'L’ottimismo è la fiducia che le cose possano andare bene.']
      ]
    }
  };

  const dialog = document.getElementById('word-book');
  const start = document.getElementById('word-start');
  const close = document.getElementById('word-close');
  const question = document.getElementById('word-question');
  const options = document.getElementById('word-options');
  const feedback = document.getElementById('word-feedback');
  const next = document.getElementById('word-next');
  let edition = editions.de;
  let page = 0;

  function showCard() {
    const [title, example, answers, correct, explanation] = edition.cards[page];
    document.getElementById('word-progress').textContent = (page + 1) + ' / ' + edition.cards.length;
    question.textContent = title;
    document.getElementById('word-example').textContent = example;
    feedback.textContent = '';
    next.hidden = true;
    next.textContent = page === edition.cards.length - 1 ? edition.done : edition.next;
    options.replaceChildren();
    answers.forEach((text, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.onclick = () => {
        for (const option of options.children) option.disabled = true;
        options.children[correct].classList.add('correct');
        feedback.textContent = (index === correct ? edition.yes + ' ' : '') + explanation;
        next.hidden = false;
        next.focus({preventScroll: true});
      };
      options.append(button);
    });
  }

  start.onclick = () => {
    page = 0;
    showCard();
    dialog.showModal();
    question.focus({preventScroll: true});
  };
  next.onclick = () => {
    if (page === edition.cards.length - 1) {
      dialog.close();
      return;
    }
    page += 1;
    showCard();
    question.focus({preventScroll: true});
  };
  close.onclick = () => dialog.close();
  dialog.addEventListener('close', () => start.focus({preventScroll: true}));

  return language => {
    edition = editions[language];
    document.getElementById('word-label').textContent = edition.start;
    close.setAttribute('aria-label', edition.close);
  };
})();
