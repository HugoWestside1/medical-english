# Medical English

A free study app for the language of medicine: flashcards with spaced repetition, a word builder, anatomy figures to label, quizzes with matching and typed answers, a jumping game, a timed exam and a searchable glossary.

It is a plain static website with no build step and no tracking. Progress is kept in each visitor's own browser, or in their account when they sign in.

## Put it online with GitHub Pages

1. Settings > General > Danger Zone > Change visibility > Public (the free plan needs a public repository).
2. Settings > Pages > Build and deployment > Deploy from a branch > `main` and `/ (root)` > Save.

The address is then `https://<your user name>.github.io/medical-english/`.

## Files

- `data.js` and `content/`: cards, words and questions, one file per chapter
- `figures.js` and `figures/`: the drawings and the position of each label
- `jump.js`: the jumping game
- `app.js`, `style.css`: the app

Visitors' saved progress depends on the order of questions and labels, so add new ones at the end of their list.

## Sign-in

Google sign-in and saved progress use Firebase (Authentication and Firestore). `config.js` holds the project's public settings, `firestore.rules` the database rules, and `account.js` the code. `vendor/firebase.js` is the Firebase 13.5.1 SDK (Apache License 2.0), bundled with only the parts the site uses.

## Ranking

The jumping game has a weekly and an all-time ranking (Firestore collection `players`, one entry per player: nickname and best scores). Weeks begin on Monday, 00:00 UTC. `firestore.rules` rejects impossible scores, but scores are counted in the browser, so the ranking is not cheat-proof. The rules must be published in the Firebase console; until then the site leaves the ranking out.

To remove someone, delete their entry in `players` in the Firebase console. To keep them out, also add a document with the same id to a collection named `blocked`.

## Credits

The drawings come from Wikimedia Commons, with labels removed and colours changed. Each figure's page in the app names the author and links to the source and the licence. Drawings under CC BY-SA keep that licence. The skeleton is by LadyofHats (public domain). The long bone, joint, neuron and blood cell drawings were made for this app.

Fonts: Figtree and Newsreader, SIL Open Font License (see `fonts/`).

The answers and explanations were written with AI and have not been checked by a teacher. This is a language-learning tool, not medical advice.
