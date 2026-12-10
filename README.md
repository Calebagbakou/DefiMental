# Défi Mental : IA & Maths (v2, architecture modulaire)

Moteur (JS) et données (JSON) sont totalement séparés : **ajouter des questions ne demande jamais de toucher au code**.

```
index.html            page unique, charge js/app.js (modules ES)
css/style.css         styles (design d'origine + setup, code, mode concours)
js/app.js             interface et déroulé du quiz
js/quiz.js            moteur de sessions (nombre libre, niveaux, types, aléatoire, sans doublon)
js/questions.js       chargement paresseux par catégorie + validation des JSON
js/generators.js      questions procédurales (maths) — optionnel
js/results.js         page de résultats et corrections
js/timer.js           chronomètre
js/security.js        mode concours (voir plus bas)
js/storage.js         sauvegarde locale (session en cours, records)
questions/index.json  liste des catégories et de leurs fichiers
questions/*.json      une banque par catégorie
tools/validate.mjs    validation des banques        (node tools/validate.mjs)
tools/test-sessions.mjs  test de sessions 20→1000   (node tools/test-sessions.mjs)
```

## Lancer / déployer
Les modules ES et `fetch` exigent un serveur HTTP : **le double-clic sur index.html ne fonctionne pas**.
- Local : `python3 -m http.server 8000` puis http://localhost:8000
- Production : déposer le dossier tel quel sur GitHub Pages, Netlify, Vercel ou tout hébergement statique.

## Format d'une question (`questions/<categorie>.json`)
```json
{ "categorie": "machine-learning", "questions": [ {
  "id": "machine-learning-0071",
  "categorie": "machine-learning",
  "sous_theme": "pandas",
  "niveau": "facile | moyen | intermediaire | difficile",
  "type": "theorique | code | situation | comparaison | instruction | prediction | debogage | interpretation",
  "enonce": "Que affiche ce code ?",
  "code": "df = pd.DataFrame({\"x\": [1, 2]})\nprint(df.shape)",
  "options": ["(2, 1)", "(1, 2)", "2", "(2,)", "3"],
  "bonne_reponse": 0,
  "explication": "shape donne (lignes, colonnes)."
} ] }
```
`code` est facultatif (texte ou tableau de lignes). Il faut **exactement 5 options distinctes** et un index 0 à 4.
Autres types de banque :
- `definition` : `{ id, categorie, sous_theme, niveau, type:"definition", terme, definition }` → le moteur crée 2 QCM (terme→définition et inverse) avec des distracteurs pris dans la même catégorie.
- `flashcard` : `{ …, type:"flashcard", enonce, reponse }` → question à réponse libre : « Voir la réponse » puis « Je savais / À revoir » (100 pts, sans chrono).
- `generateur` : `{ …, type:"generateur", generateur:"math" }` → questions illimitées produites par `js/generators.js`.

## Ajouter 100 questions sans toucher au moteur
1. Ouvrir (ou créer) `questions/<categorie>.json`, coller les 100 objets dans `questions` (ids uniques, ex. `machine-learning-0200`…).
2. `node tools/validate.mjs` : liste les champs manquants, ids dupliqués, propositions ≠ 5, index invalide, doublons d'énoncé.
3. Recharger la page. Les questions invalides sont ignorées au chargement et signalées (bandeau + console).

## Ajouter une catégorie
1. Créer `questions/ma-categorie.json` (`"categorie": "ma-categorie"` partout).
2. Ajouter dans `questions/index.json` : `{ "id": "ma-categorie", "nom": "…", "description": "…", "fichiers": ["ma-categorie.json"] }`.
Une catégorie peut avoir plusieurs fichiers (ex. `linux.json` + `linux-defis.json`) : ils sont fusionnés et validés ensemble.

## AMA - Révision
La catégorie spéciale `AMA - Révision` utilise les banques JSON du dossier `ama/`. Elle propose une révision globale ou un des sept thèmes disponibles. Chaque question conserve son champ `chrono`, utilisé comme durée de base en secondes ; la session permet d'y ajouter de 1 à 10 secondes (3 secondes par défaut).

## Sessions
Nombre de questions (20, 50, 100, 200, 500, 1000, toutes), niveaux, types, durée (fixe ou selon le niveau : 3 s facile, 5 s moyen, 7 s intermédiaire, 10 s difficile) et ordre aléatoire sont indépendants de la taille de la banque. Aucune question n'apparaît deux fois ; si la banque est trop petite, la session est raccourcie avec un message. Ordre de priorité quand toutes les sources sont cochées : QCM rédigés → questions générées → définitions → défis libres. Le mode « Toutes » plafonne les questions générées à 100. La session en cours est sauvegardée à chaque réponse (« Reprendre »). Pendant le quiz, la bonne réponse n'est jamais révélée ; les corrections et explications sont dans « À revoir ».
Les résultats mettent en avant le nombre de bonnes réponses dans un cercle coloré selon la mention. MathJax met en forme les équations et systèmes sur les appareils compatibles ; les exposants et indices ont aussi une présentation de repli lisible sur mobile.

## Mode concours (limites assumées)
Un site web ne peut **ni empêcher les captures d'écran ni garantir l'intégrité** d'une épreuve. Le mode concours dissuade et journalise : sélection de texte, clic droit, copier/couper/coller et raccourcis (Ctrl+C/X/A/S/P/U, F12) bloqués ; changements d'onglet, perte de focus et touche PrintScreen **détectés et enregistrés avec heure et nature** ; questions masquées quand la page passe en arrière-plan ; avertissement affiché. **Aucune pénalité automatique** : le résultat affiche seulement un résumé informatif.
**Android (FLAG_SECURE)** : empaqueter le site dans une WebView et exposer `window.DefiNative.setSecure(boolean)` (`@JavascriptInterface`) qui fait `window.setFlags(FLAG_SECURE, FLAG_SECURE)` / `clearFlags`. `security.js` l'appelle déjà au début et à la fin d'une épreuve.

## Migration vers Supabase
Seules deux fonctions touchent aux données : `loadIndex`/`loadCategory` (`js/questions.js`, paramètre `fetcher`) et `js/storage.js`. Remplacez-les par des requêtes Supabase (table `questions` avec les mêmes champs, `options` en `jsonb`) en conservant `validateBank`.

## Contenu importé
Les défis Linux (`questions/linux-defis.json`, 500 questions) viennent du fichier `Linux_500_defis_1.md` (cours de 2013) : réponses reprises telles quelles, certaines utilisent des outils anciens (`apt-get`, `ifconfig`, `netstat`).
La banque de culture générale (`questions/culture-generale-maths.json`) comprend 938 QCM adaptés de *1000 questions-quiz mathématiques, vol. 1* de Charles-É. Jean (Récréomath). Les questions Oui/Non et Vrai/Faux à deux choix ainsi que les énoncés dupliqués ont été écartés pour respecter le format à cinq choix de l’application.
