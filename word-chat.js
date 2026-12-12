const showWordChat = (() => {
  const editions = {
    de: {
      next: 'Nächstes Wort →', again: 'Noch mal spielen', yes: 'Genau!', no: 'Nicht ganz.',
      rounds: [
        ['Drei Töne von diesem Lied und ich bin wieder 16. Wie heißt dieses Gefühl?', ['Déjà-vu', 'Nostalgie'], 1, 'Nostalgie ist die Sehnsucht nach einem Stück Vergangenheit. Bei einem Déjà-vu kommt dir ein neuer Moment seltsam vertraut vor.'],
        ['Gestern fehlten mir die Worte. Die perfekte Antwort fiel mir erst auf dem Heimweg ein. Gibt’s dafür ein Wort?', ['Treppenwitz', 'Insiderwitz'], 0, 'Ein Treppenwitz ist die schlagfertige Antwort, die dir erst hinterher einfällt – als wärst du schon auf der Treppe.'],
        ['Ich wollte nur kurz in den Buchladen. Jetzt hab ich drei Romane im Rucksack. Was war das?', ['Hamsterkauf', 'Impulskauf'], 1, 'Beim Impulskauf entscheidet der Moment. Ein Hamsterkauf füllt den Vorrat, weil man fürchtet, dass etwas knapp wird.']
      ]
    },
    en: {
      next: 'Next word →', again: 'Play again', yes: 'Exactly!', no: 'Not quite.',
      rounds: [
        ['Three notes of this song and I’m sixteen again. What’s that feeling called?', ['Déjà vu', 'Nostalgia'], 1, 'Nostalgia is a longing for a piece of your past. Déjà vu is when a new moment feels strangely familiar.'],
        ['My sister just texted “Tuesday lasagna” and I can’t stop laughing. It makes sense to exactly two people. What do we call that?', ['An inside joke', 'A running joke'], 0, 'An inside joke needs shared history to make sense. A running joke gets its effect from coming back again and again.'],
        ['I only popped into the bookshop to browse. Now I’ve got three novels in my bag. What was that?', ['Panic buying', 'An impulse buy'], 1, 'An impulse buy happens on the spur of the moment. Panic buying means stocking up because you think something might run out.']
      ]
    },
    fr: {
      next: 'Mot suivant →', again: 'Rejouer', yes: 'Exactement !', no: 'Pas tout à fait.',
      rounds: [
        ['Trois notes de cette chanson et j’ai de nouveau seize ans. Comment s’appelle ce sentiment ?', ['Le déjà-vu', 'La nostalgie'], 1, 'La nostalgie, c’est le regret tendre d’un moment passé. Le déjà-vu donne à une scène nouvelle un air étrangement familier.'],
        ['Hier, quelqu’un m’a lancé une pique. La réplique parfaite m’est venue en rentrant. Comment appelle-t-on ça ?', ['L’esprit de l’escalier', 'Le sens de la répartie'], 0, 'Avoir l’esprit de l’escalier, c’est trouver la bonne réplique trop tard. Avoir de la répartie, c’est la trouver sur le moment.'],
        ['Je voulais juste flâner en librairie. Me voilà avec trois romans dans mon sac. Comment appelle-t-on ça ?', ['Un achat de précaution', 'Un achat impulsif'], 1, 'Un achat impulsif se décide sur le moment. Un achat de précaution sert à faire des réserves pour plus tard.']
      ]
    },
    es: {
      next: 'Siguiente palabra →', again: 'Volver a jugar', yes: '¡Exacto!', no: 'No exactamente.',
      rounds: [
        ['Suenan tres notas de esta canción y vuelvo a tener dieciséis años. ¿Cómo se llama esa sensación?', ['Déjà vu', 'Nostalgia'], 1, 'La nostalgia es la añoranza de un momento del pasado. Un déjà vu hace que una situación nueva te parezca extrañamente familiar.'],
        ['Hace una hora que terminamos de comer, pero seguimos en la mesa contándonos historias. ¿Cómo se llama ese rato?', ['Sobremesa', 'Merienda'], 0, 'La sobremesa es el rato que se pasa a la mesa después de comer. La merienda es otra comida, normalmente por la tarde.'],
        ['Entré en la librería solo para echar un vistazo. Salí con tres novelas. ¿Qué fue eso?', ['Una compra preventiva', 'Una compra impulsiva'], 1, 'Una compra impulsiva nace de las ganas del momento. Una compra preventiva se hace por si algo falta más adelante.']
      ]
    },
    it: {
      next: 'Parola successiva →', again: 'Gioca di nuovo', yes: 'Esatto!', no: 'Quasi.',
      rounds: [
        ['Bastano tre note di questa canzone e ho di nuovo sedici anni. Come si chiama questa sensazione?', ['Déjà-vu', 'Nostalgia'], 1, 'La nostalgia è il desiderio di ritrovare un momento del passato. Il déjà-vu fa sembrare stranamente familiare una scena nuova.'],
        ['Ho appena finito le lasagne della nonna. Sono ancora a tavola e mi si chiudono gli occhi. Come lo diresti tra amici?', ['Abbiocco', 'Capogiro'], 0, 'L’abbiocco è quel sonno che ti prende di colpo, spesso dopo mangiato. Con un capogiro, invece, ti sembra che tutto giri.'],
        ['Entro in libreria solo per dare un’occhiata. Esco con tre romanzi nello zaino. Che cos’è stato?', ['Un acquisto di scorta', 'Un acquisto d’impulso'], 1, 'Un acquisto d’impulso nasce da una voglia improvvisa. Quando fai scorta, compri qualcosa per averlo a disposizione più avanti.']
      ]
    }
  };

  const chat = document.getElementById('wortprobe');
  const prompt = document.getElementById('chat-prompt');
  const replies = document.getElementById('chat-replies');
  const feedback = document.getElementById('chat-feedback');
  const next = document.getElementById('chat-next');
  let edition;
  let index;

  function render() {
    const [question, words, correct, explanation] = edition.rounds[index];
    document.getElementById('chat-count').textContent = (index + 1) + ' / ' + edition.rounds.length;
    prompt.textContent = question;
    feedback.textContent = '';
    feedback.classList.remove('arrive');
    next.hidden = true;
    next.textContent = index === edition.rounds.length - 1 ? edition.again : edition.next;
    replies.replaceChildren();

    words.forEach((word, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chat-reply';
      button.textContent = word;
      button.onclick = () => {
        for (const reply of replies.children) reply.disabled = true;
        button.classList.add('chosen');
        const result = i === correct ? edition.yes : edition.no;
        feedback.textContent = result + ' ' + explanation;
        feedback.classList.add('arrive');
        next.hidden = false;
        next.focus({preventScroll: true});
      };
      replies.append(button);
    });
  }

  next.onclick = () => {
    index = (index + 1) % edition.rounds.length;
    render();
    prompt.focus();
  };

  return language => {
    if (edition === editions[language]) return;
    edition = editions[language];
    index = 0;
    render();
    chat.hidden = false;
  };
})();
