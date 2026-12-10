// Probabilités & dénombrement — questions 171 à 240
const data = {
  "categorie": "AMA - Révisions",
  "questions": [
    {
      "id": "ama-0171",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre pair est :",
      "options": [
        "1/4",
        "1/6",
        "1/2",
        "2/3"
      ],
      "bonne_reponse": 2,
      "explication": "Pairs : 2, 4, 6 → 3 cas sur 6, soit 1/2.",
      "chrono": 3
    },
    {
      "id": "ama-0172",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un multiple de 3 est :",
      "options": [
        "1/3",
        "2/3",
        "1/2",
        "1/6"
      ],
      "bonne_reponse": 0,
      "explication": "Multiples de 3 : 3 et 6 → 2 cas sur 6, soit 1/3.",
      "chrono": 3
    },
    {
      "id": "ama-0173",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre premier est :",
      "options": [
        "1/6",
        "2/3",
        "1/4",
        "1/2"
      ],
      "bonne_reponse": 3,
      "explication": "Nombres premiers : 2, 3, 5 → 3 cas sur 6, soit 1/2 (1 n'est pas premier).",
      "chrono": 4
    },
    {
      "id": "ama-0174",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre strictement inférieur à 3 est :",
      "options": [
        "1/6",
        "1/3",
        "2/3",
        "1/2"
      ],
      "bonne_reponse": 1,
      "explication": "Valeurs 1 et 2 → 2 cas sur 6, soit 1/3.",
      "chrono": 3
    },
    {
      "id": "ama-0175",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre différent de 1 est :",
      "options": [
        "2/3",
        "5/6",
        "5/12",
        "1/6"
      ],
      "bonne_reponse": 1,
      "explication": "P = 1 − 1/6 = 5/6.",
      "chrono": 3
    },
    {
      "id": "ama-0176",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un diviseur de 6 est :",
      "options": [
        "1/3",
        "1/6",
        "2/3",
        "5/3"
      ],
      "bonne_reponse": 2,
      "explication": "Diviseurs de 6 : 1, 2, 3, 6 → 4 cas sur 6, soit 2/3.",
      "chrono": 4
    },
    {
      "id": "ama-0177",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 4 boules rouges et 4 boules bleues. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "3/2",
        "−1/2",
        "1/2",
        "1"
      ],
      "bonne_reponse": 2,
      "explication": "L'urne contient 8 boules dont 4 rouges : P = 4/8 = 1/2.",
      "chrono": 3
    },
    {
      "id": "ama-0178",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 6 boules rouges et 3 boules bleues. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "2",
        "2/3",
        "1/3",
        "1/2"
      ],
      "bonne_reponse": 1,
      "explication": "L'urne contient 9 boules dont 6 rouges : P = 6/9 = 2/3.",
      "chrono": 3
    },
    {
      "id": "ama-0179",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 3 boules rouges, 4 boules bleues et 2 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit bleue est :",
      "options": [
        "4/9",
        "5/9",
        "4/5",
        "1/3"
      ],
      "bonne_reponse": 0,
      "explication": "L'urne contient 9 boules dont 4 bleues : P = 4/9.",
      "chrono": 3
    },
    {
      "id": "ama-0180",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 3 boules rouges, 6 boules bleues et 2 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "3/11",
        "3/8",
        "1/3",
        "8/11"
      ],
      "bonne_reponse": 0,
      "explication": "L'urne contient 11 boules dont 3 rouges : P = 3/11.",
      "chrono": 3
    },
    {
      "id": "ama-0181",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 2 boules rouges et 2 boules bleues. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "1/2",
        "−1/2",
        "3/2",
        "1"
      ],
      "bonne_reponse": 0,
      "explication": "L'urne contient 4 boules dont 2 rouges : P = 2/4 = 1/2.",
      "chrono": 3
    },
    {
      "id": "ama-0182",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 5 boules rouges, 5 boules bleues et 3 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "1/3",
        "5/8",
        "5/13",
        "8/13"
      ],
      "bonne_reponse": 2,
      "explication": "L'urne contient 13 boules dont 5 rouges : P = 5/13.",
      "chrono": 3
    },
    {
      "id": "ama-0183",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 12 est :",
      "options": [
        "1/3",
        "1/12",
        "1/11",
        "1/36"
      ],
      "bonne_reponse": 3,
      "explication": "Sur les 36 couples équiprobables, 1 donnent une somme de 12 : P = 1/36.",
      "chrono": 4
    },
    {
      "id": "ama-0184",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 11 est :",
      "options": [
        "1/18",
        "1/6",
        "11/36",
        "1/11"
      ],
      "bonne_reponse": 0,
      "explication": "Sur les 36 couples équiprobables, 2 donnent une somme de 11 : P = 2/36 = 1/18.",
      "chrono": 4
    },
    {
      "id": "ama-0185",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 10 est :",
      "options": [
        "1/11",
        "1/12",
        "5/18",
        "1/4"
      ],
      "bonne_reponse": 1,
      "explication": "Sur les 36 couples équiprobables, 3 donnent une somme de 10 : P = 3/36 = 1/12.",
      "chrono": 4
    },
    {
      "id": "ama-0186",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 2 est :",
      "options": [
        "1/11",
        "1/18",
        "1/12",
        "1/36"
      ],
      "bonne_reponse": 3,
      "explication": "Sur les 36 couples équiprobables, 1 donnent une somme de 2 : P = 1/36.",
      "chrono": 4
    },
    {
      "id": "ama-0187",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 4 est :",
      "options": [
        "1/11",
        "1/9",
        "1/12",
        "1/4"
      ],
      "bonne_reponse": 2,
      "explication": "Sur les 36 couples équiprobables, 3 donnent une somme de 4 : P = 3/36 = 1/12.",
      "chrono": 4
    },
    {
      "id": "ama-0188",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 3 est :",
      "options": [
        "1/12",
        "1/18",
        "1/11",
        "1/6"
      ],
      "bonne_reponse": 1,
      "explication": "Sur les 36 couples équiprobables, 2 donnent une somme de 3 : P = 2/36 = 1/18.",
      "chrono": 4
    },
    {
      "id": "ama-0189",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 5 est :",
      "options": [
        "5/36",
        "1/9",
        "1/11",
        "1/3"
      ],
      "bonne_reponse": 1,
      "explication": "Sur les 36 couples équiprobables, 4 donnent une somme de 5 : P = 4/36 = 1/9.",
      "chrono": 4
    },
    {
      "id": "ama-0190",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 2 personnes parmi 9 (sans tenir compte de l'ordre) ?",
      "options": [
        "36",
        "81",
        "72",
        "18"
      ],
      "bonne_reponse": 0,
      "explication": "C(9, 2) = 36.",
      "chrono": 4
    },
    {
      "id": "ama-0191",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 3 personnes parmi 8 (sans tenir compte de l'ordre) ?",
      "options": [
        "336",
        "56",
        "512",
        "24"
      ],
      "bonne_reponse": 1,
      "explication": "C(8, 3) = 56.",
      "chrono": 4
    },
    {
      "id": "ama-0192",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 2 personnes parmi 4 (sans tenir compte de l'ordre) ?",
      "options": [
        "16",
        "6",
        "12",
        "8"
      ],
      "bonne_reponse": 1,
      "explication": "C(4, 2) = 6.",
      "chrono": 3
    },
    {
      "id": "ama-0193",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 2 personnes parmi 7 (sans tenir compte de l'ordre) ?",
      "options": [
        "42",
        "14",
        "21",
        "49"
      ],
      "bonne_reponse": 2,
      "explication": "C(7, 2) = 21.",
      "chrono": 3
    },
    {
      "id": "ama-0194",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 3 personnes parmi 10 (sans tenir compte de l'ordre) ?",
      "options": [
        "1 000",
        "720",
        "120",
        "30"
      ],
      "bonne_reponse": 2,
      "explication": "C(10, 3) = 120.",
      "chrono": 4
    },
    {
      "id": "ama-0195",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 3 personnes parmi 7 (sans tenir compte de l'ordre) ?",
      "options": [
        "35",
        "343",
        "21",
        "210"
      ],
      "bonne_reponse": 0,
      "explication": "C(7, 3) = 35.",
      "chrono": 4
    },
    {
      "id": "ama-0196",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "arrangements_permutations",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Une course compte 8 coureurs. Combien de podiums (1er, 2e) différents sont possibles ?",
      "options": [
        "16",
        "64",
        "56",
        "28"
      ],
      "bonne_reponse": 2,
      "explication": "On choisit le 1er (8 possibilités) puis le 2e (7) : 8 × 7 = 56.",
      "chrono": 4
    },
    {
      "id": "ama-0197",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "arrangements_permutations",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "De combien de façons peut-on ranger 3 objets différents en ligne ?",
      "options": [
        "7",
        "8",
        "9",
        "6"
      ],
      "bonne_reponse": 3,
      "explication": "3! = 6.",
      "chrono": 3
    },
    {
      "id": "ama-0198",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "arrangements_permutations",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Une course compte 5 coureurs. Combien de podiums (1er, 2e) différents sont possibles ?",
      "options": [
        "10",
        "21",
        "25",
        "20"
      ],
      "bonne_reponse": 3,
      "explication": "On choisit le 1er (5 possibilités) puis le 2e (4) : 5 × 4 = 20.",
      "chrono": 4
    },
    {
      "id": "ama-0199",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "arrangements_permutations",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "De combien de façons peut-on ranger 6 objets différents en ligne ?",
      "options": [
        "36",
        "64",
        "30",
        "720"
      ],
      "bonne_reponse": 3,
      "explication": "6! = 720.",
      "chrono": 4
    },
    {
      "id": "ama-0200",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Si P(A) = 0,3, alors P(Ā) vaut :",
      "options": [
        "0,85",
        "0,8",
        "0,3",
        "0,7"
      ],
      "bonne_reponse": 3,
      "explication": "P(Ā) = 1 − P(A) = 0,7.",
      "chrono": 3
    },
    {
      "id": "ama-0201",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "A et B sont incompatibles, P(A) = 0,4 et P(B) = 0,2. P(A ∪ B) vaut :",
      "options": [
        "0,6",
        "0,2",
        "0,52",
        "0,08"
      ],
      "bonne_reponse": 0,
      "explication": "Incompatibles : P(A ∪ B) = P(A) + P(B) = 0,6.",
      "chrono": 3
    },
    {
      "id": "ama-0202",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "A et B sont indépendants, P(A) = 0,6 et P(B) = 0,4. P(A ∩ B) vaut :",
      "options": [
        "0,24",
        "0,76",
        "0",
        "1"
      ],
      "bonne_reponse": 0,
      "explication": "Indépendants : P(A ∩ B) = P(A) × P(B) = 0,24.",
      "chrono": 3
    },
    {
      "id": "ama-0203",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "A et B sont incompatibles, P(A) = 0,2 et P(B) = 0,3. P(A ∪ B) vaut :",
      "options": [
        "0,06",
        "0,44",
        "0,1",
        "0,5"
      ],
      "bonne_reponse": 3,
      "explication": "P(A ∪ B) = 0,2 + 0,3 = 0,5.",
      "chrono": 3
    },
    {
      "id": "ama-0204",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Si P(A) = 0,1, alors P(Ā) vaut :",
      "options": [
        "0,95",
        "0,6",
        "0,9",
        "0,1"
      ],
      "bonne_reponse": 2,
      "explication": "P(Ā) = 1 − 0,1 = 0,9.",
      "chrono": 3
    },
    {
      "id": "ama-0205",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "P(A) = 0,1, P(B) = 0,1 et P(A ∩ B) = 0,1. P(A ∪ B) vaut :",
      "options": [
        "0,3",
        "0,2",
        "0,01",
        "0,1"
      ],
      "bonne_reponse": 3,
      "explication": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,1 + 0,1 − 0,1 = 0,1.",
      "chrono": 4
    },
    {
      "id": "ama-0206",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilites_evenements",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "A et B sont incompatibles, P(A) = 0,3 et P(B) = 0,3. P(A ∪ B) vaut :",
      "options": [
        "0",
        "0,6",
        "0,51",
        "0,09"
      ],
      "bonne_reponse": 1,
      "explication": "P(A ∪ B) = 0,3 + 0,3 = 0,6.",
      "chrono": 3
    },
    {
      "id": "ama-0207",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_conditionnelle",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Si P(A ∩ B) = 0,15 et P(B) = 0,2, alors P(A | B) vaut :",
      "options": [
        "0,35",
        "0,75",
        "0,03",
        "0,05"
      ],
      "bonne_reponse": 1,
      "explication": "P(A | B) = P(A ∩ B) / P(B) = 0,15 / 0,2 = 0,75.",
      "chrono": 4
    },
    {
      "id": "ama-0208",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_conditionnelle",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Si P(A ∩ B) = 0,05 et P(B) = 0,2, alors P(A | B) vaut :",
      "options": [
        "1,25",
        "0,01",
        "0,15",
        "0,25"
      ],
      "bonne_reponse": 3,
      "explication": "P(A | B) = P(A ∩ B) / P(B) = 0,05 / 0,2 = 0,25.",
      "chrono": 4
    },
    {
      "id": "ama-0209",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_conditionnelle",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Si P(A ∩ B) = 0,4 et P(B) = 0,4, alors P(A | B) vaut :",
      "options": [
        "1",
        "0,16",
        "0",
        "0,8"
      ],
      "bonne_reponse": 0,
      "explication": "P(A | B) = P(A ∩ B) / P(B) = 0,4 / 0,4 = 1,0.",
      "chrono": 4
    },
    {
      "id": "ama-0210",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_conditionnelle",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "Si P(A ∩ B) = 0,3 et P(B) = 0,4, alors P(A | B) vaut :",
      "options": [
        "0,12",
        "0,7",
        "0,75",
        "0,1"
      ],
      "bonne_reponse": 2,
      "explication": "P(A | B) = P(A ∩ B) / P(B) = 0,3 / 0,4 = 0,75.",
      "chrono": 4
    },
    {
      "id": "ama-0211",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "10 % des pièces sont défectueuses. Un contrôle signale 90 % des pièces défectueuses et 10 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "1/10",
        "9/10",
        "9/100",
        "1/2"
      ],
      "bonne_reponse": 3,
      "explication": "P(signalée) = 1/10×9/10 + 9/10×1/10 = 9/50. P(défectueuse | signalée) = 9/100 / 9/50 = 1/2.",
      "chrono": 6
    },
    {
      "id": "ama-0212",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "50 % des pièces sont défectueuses. Un contrôle signale 40 % des pièces défectueuses et 10 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "4/5",
        "2/5",
        "1/2",
        "9/10"
      ],
      "bonne_reponse": 0,
      "explication": "P(signalée) = 1/2×2/5 + 1/2×1/10 = 1/4. P(défectueuse | signalée) = 1/5 / 1/4 = 4/5.",
      "chrono": 6
    },
    {
      "id": "ama-0213",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "20 % des pièces sont défectueuses. Un contrôle signale 100 % des pièces défectueuses et 20 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "1/5",
        "1",
        "5/9",
        "4/5"
      ],
      "bonne_reponse": 2,
      "explication": "P(signalée) = 1/5×1 + 4/5×1/5 = 9/25. P(défectueuse | signalée) = 1/5 / 9/25 = 5/9.",
      "chrono": 6
    },
    {
      "id": "ama-0214",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "50 % des pièces sont défectueuses. Un contrôle signale 80 % des pièces défectueuses et 20 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "1/2",
        "4/5",
        "2/5",
        "9/5"
      ],
      "bonne_reponse": 1,
      "explication": "P(signalée) = 1/2×4/5 + 1/2×1/5 = 1/2. P(défectueuse | signalée) = 2/5 / 1/2 = 4/5.",
      "chrono": 6
    },
    {
      "id": "ama-0215",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "30 % des pièces sont défectueuses. Un contrôle signale 50 % des pièces défectueuses et 50 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "3/10",
        "13/10",
        "3/20",
        "1/2"
      ],
      "bonne_reponse": 0,
      "explication": "P(signalée) = 3/10×1/2 + 7/10×1/2 = 1/2. P(défectueuse | signalée) = 3/20 / 1/2 = 3/10.",
      "chrono": 6
    },
    {
      "id": "ama-0216",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "probabilite_bayes",
      "niveau": "difficile",
      "type": "calcul",
      "enonce": "20 % des pièces sont défectueuses. Un contrôle signale 50 % des pièces défectueuses et 25 % des pièces saines. Une pièce est signalée. La probabilité qu'elle soit défectueuse est :",
      "options": [
        "1/3",
        "1/2",
        "3/4",
        "1/5"
      ],
      "bonne_reponse": 0,
      "explication": "P(signalée) = 1/5×1/2 + 4/5×1/4 = 3/10. P(défectueuse | signalée) = 1/10 / 3/10 = 1/3.",
      "chrono": 6
    },
    {
      "id": "ama-0217",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "loi_binomiale",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "X suit la loi binomiale B(50 ; 0,2). E(X) vaut :",
      "options": [
        "40",
        "0,2",
        "10",
        "8"
      ],
      "bonne_reponse": 2,
      "explication": "E(X) = n·p = 50 × 0,2 = 10.",
      "chrono": 4
    },
    {
      "id": "ama-0218",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "loi_binomiale",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "X suit la loi binomiale B(20 ; 0,3). E(X) vaut :",
      "options": [
        "6",
        "14",
        "4,2",
        "0,3"
      ],
      "bonne_reponse": 0,
      "explication": "E(X) = n·p = 20 × 0,3 = 6.",
      "chrono": 4
    },
    {
      "id": "ama-0219",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "loi_binomiale",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "X suit la loi binomiale B(20 ; 0,3). V(X) vaut :",
      "options": [
        "6",
        "4,2",
        "0,21",
        "1,8"
      ],
      "bonne_reponse": 1,
      "explication": "V(X) = n·p·(1 − p) = 20 × 0,3 × 0,7 = 4,2.",
      "chrono": 5
    },
    {
      "id": "ama-0220",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "loi_binomiale",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "X suit la loi binomiale B(100 ; 0,5). V(X) vaut :",
      "options": [
        "0,25",
        "50",
        "26",
        "25"
      ],
      "bonne_reponse": 3,
      "explication": "V(X) = n·p·(1 − p) = 100 × 0,5 × 0,5 = 25,0.",
      "chrono": 5
    },
    {
      "id": "ama-0221",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "loi_binomiale",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "X suit la loi binomiale B(10 ; 0,2). E(X) vaut :",
      "options": [
        "1,6",
        "2",
        "8",
        "0,2"
      ],
      "bonne_reponse": 1,
      "explication": "E(X) = n·p = 10 × 0,2 = 2.",
      "chrono": 4
    },
    {
      "id": "ama-0222",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 2 fois une pièce équilibrée. La probabilité d'obtenir au moins un FACE est :",
      "options": [
        "1/4",
        "3/4",
        "1/2",
        "7/4"
      ],
      "bonne_reponse": 1,
      "explication": "Événement contraire : aucun FACE, de probabilité (1/2)^2 = 1/4. Donc P = 1 − 1/4 = 3/4.",
      "chrono": 4
    },
    {
      "id": "ama-0223",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 3 fois une pièce équilibrée. La probabilité d'obtenir au moins un FACE est :",
      "options": [
        "1/8",
        "7/8",
        "1/2",
        "3/8"
      ],
      "bonne_reponse": 1,
      "explication": "Événement contraire : aucun FACE, de probabilité (1/2)^3 = 1/8. Donc P = 1 − 1/8 = 7/8.",
      "chrono": 4
    },
    {
      "id": "ama-0224",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 4 fois une pièce équilibrée. La probabilité d'obtenir au moins un PILE est :",
      "options": [
        "1/16",
        "1/4",
        "15/16",
        "1/2"
      ],
      "bonne_reponse": 2,
      "explication": "Événement contraire : aucun PILE, de probabilité (1/2)^4 = 1/16. Donc P = 1 − 1/16 = 15/16.",
      "chrono": 4
    },
    {
      "id": "ama-0225",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 5 fois une pièce équilibrée. La probabilité d'obtenir au moins un FACE est :",
      "options": [
        "1/2",
        "1/32",
        "31/32",
        "5/32"
      ],
      "bonne_reponse": 2,
      "explication": "Événement contraire : aucun FACE, de probabilité (1/2)^5 = 1/32. Donc P = 1 − 1/32 = 31/32.",
      "chrono": 4
    },
    {
      "id": "ama-0226",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 4 fois une pièce équilibrée. La probabilité d'obtenir au moins un FACE est :",
      "options": [
        "1/2",
        "1/4",
        "1/16",
        "15/16"
      ],
      "bonne_reponse": 3,
      "explication": "Événement contraire : aucun FACE, de probabilité (1/2)^4 = 1/16. Donc P = 1 − 1/16 = 15/16.",
      "chrono": 4
    },
    {
      "id": "ama-0227",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "au_moins_un",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance 3 fois une pièce équilibrée. La probabilité d'obtenir au moins un PILE est :",
      "options": [
        "1/8",
        "7/8",
        "1/2",
        "3/8"
      ],
      "bonne_reponse": 1,
      "explication": "Événement contraire : aucun PILE, de probabilité (1/2)^3 = 1/8. Donc P = 1 − 1/8 = 7/8.",
      "chrono": 4
    },
    {
      "id": "ama-0228",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un nombre supérieur ou égal à 5 est :",
      "options": [
        "1/3",
        "1/6",
        "2/3",
        "1/2"
      ],
      "bonne_reponse": 0,
      "explication": "Valeurs 5 et 6 → 2 cas sur 6, soit 1/3.",
      "chrono": 3
    },
    {
      "id": "ama-0229",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "de_unique",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "On lance un dé équilibré à 6 faces. La probabilité d'obtenir un 6 est :",
      "options": [
        "1/6",
        "1/12",
        "2/3",
        "5/6"
      ],
      "bonne_reponse": 0,
      "explication": "Un seul cas favorable sur 6 : 1/6.",
      "chrono": 3
    },
    {
      "id": "ama-0230",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 4 boules rouges et 1 boule bleue. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "1/5",
        "4",
        "1/2",
        "4/5"
      ],
      "bonne_reponse": 3,
      "explication": "L'urne contient 5 boules dont 4 rouges : P = 4/5.",
      "chrono": 3
    },
    {
      "id": "ama-0231",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 2 boules rouges, 1 boule bleue et 2 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "2/3",
        "1/3",
        "2/5",
        "3/5"
      ],
      "bonne_reponse": 2,
      "explication": "L'urne contient 5 boules dont 2 rouges : P = 2/5.",
      "chrono": 3
    },
    {
      "id": "ama-0232",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 3 boules rouges, 4 boules bleues et 3 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit verte est :",
      "options": [
        "7/10",
        "3/10",
        "3/7",
        "1/3"
      ],
      "bonne_reponse": 1,
      "explication": "L'urne contient 10 boules dont 3 vertes : P = 3/10.",
      "chrono": 3
    },
    {
      "id": "ama-0233",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 3 boules rouges et 5 boules bleues. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "3/5",
        "1/2",
        "5/8",
        "3/8"
      ],
      "bonne_reponse": 3,
      "explication": "L'urne contient 8 boules dont 3 rouges : P = 3/8.",
      "chrono": 3
    },
    {
      "id": "ama-0234",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 3 boules rouges, 6 boules bleues et 3 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit verte est :",
      "options": [
        "1/4",
        "3/4",
        "5/4",
        "1/3"
      ],
      "bonne_reponse": 0,
      "explication": "L'urne contient 12 boules dont 3 vertes : P = 3/12 = 1/4.",
      "chrono": 3
    },
    {
      "id": "ama-0235",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "urnes",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "Une urne contient 4 boules rouges, 6 boules bleues et 3 boules vertes. On tire une boule au hasard. La probabilité qu'elle soit rouge est :",
      "options": [
        "1/3",
        "4/13",
        "4/9",
        "9/13"
      ],
      "bonne_reponse": 1,
      "explication": "L'urne contient 13 boules dont 4 rouges : P = 4/13.",
      "chrono": 3
    },
    {
      "id": "ama-0236",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 7 est :",
      "options": [
        "1/2",
        "7/36",
        "1/11",
        "1/6"
      ],
      "bonne_reponse": 3,
      "explication": "Sur les 36 couples équiprobables, 6 donnent une somme de 7 : P = 6/36 = 1/6.",
      "chrono": 4
    },
    {
      "id": "ama-0237",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 6 est :",
      "options": [
        "5/12",
        "1/11",
        "5/36",
        "1/6"
      ],
      "bonne_reponse": 2,
      "explication": "Sur les 36 couples équiprobables, 5 donnent une somme de 6 : P = 5/36.",
      "chrono": 4
    },
    {
      "id": "ama-0238",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "deux_des",
      "niveau": "moyen",
      "type": "calcul",
      "enonce": "On lance deux dés équilibrés. La probabilité que la somme fasse 8 est :",
      "options": [
        "5/12",
        "1/11",
        "5/36",
        "2/9"
      ],
      "bonne_reponse": 2,
      "explication": "Sur les 36 couples équiprobables, 5 donnent une somme de 8 : P = 5/36.",
      "chrono": 4
    },
    {
      "id": "ama-0239",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "combinaisons",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "De combien de façons peut-on choisir 2 personnes parmi 8 (sans tenir compte de l'ordre) ?",
      "options": [
        "28",
        "56",
        "16",
        "64"
      ],
      "bonne_reponse": 0,
      "explication": "C(8, 2) = 28.",
      "chrono": 3
    },
    {
      "id": "ama-0240",
      "categorie": "Probabilités & dénombrement",
      "sous_theme": "permutations",
      "niveau": "facile",
      "type": "calcul",
      "enonce": "De combien de façons peut-on ranger 5 objets différents en ligne ?",
      "options": [
        "25",
        "20",
        "32",
        "120"
      ],
      "bonne_reponse": 3,
      "explication": "5! = 120.",
      "chrono": 3
    }
  ]
};

if (typeof module !== "undefined") module.exports = data;
