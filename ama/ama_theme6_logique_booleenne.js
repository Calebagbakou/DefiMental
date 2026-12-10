// Logique booléenne — questions 381 à 425
const data = {
  "categorie": "AMA - Révisions",
  "questions": [
    {
      "id": "ama-0381",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = FAUX, « (A OU B) XOR NON B » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : (FAUX OU FAUX) XOR NON FAUX. Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 5
    },
    {
      "id": "ama-0382",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = FAUX, « B OU NON C » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "On ne peut pas savoir",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : FAUX OU NON FAUX. Résultat : VRAI.",
      "chrono": 4
    },
    {
      "id": "ama-0383",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = VRAI, « (A OU B) OU (A OU A) » vaut :",
      "options": [
        "FAUX",
        "On ne peut pas savoir",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : (FAUX OU VRAI) OU (FAUX OU FAUX). Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0384",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = FAUX, « NON A ET (A XOR A) » vaut :",
      "options": [
        "FAUX",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : NON VRAI ET (VRAI XOR VRAI). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0385",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (B ET A) XOR A » vaut :",
      "options": [
        "FAUX",
        "On ne peut pas savoir",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : (VRAI ET VRAI) XOR VRAI. Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0386",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, C = VRAI, « NON (B XOR A) » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "On ne peut pas savoir",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : NON (VRAI XOR VRAI). Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0387",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (B OU B) XOR (B ET A) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : (VRAI OU VRAI) XOR (VRAI ET VRAI). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0388",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = VRAI, C = VRAI, « A ET C » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "Ni vrai ni faux",
        "VRAI"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : FAUX ET VRAI. Résultat : FAUX.",
      "chrono": 3
    },
    {
      "id": "ama-0389",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = FAUX, « (A XOR A) XOR (B XOR A) » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "Ni vrai ni faux",
        "On ne peut pas savoir"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : (FAUX XOR FAUX) XOR (FAUX XOR FAUX). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0390",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = VRAI, « (A OU C) OU (A OU A) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "Ni vrai ni faux",
        "FAUX",
        "VRAI"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI OU VRAI) OU (VRAI OU VRAI). Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0391",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, C = VRAI, « C OU B » vaut :",
      "options": [
        "FAUX",
        "On ne peut pas savoir",
        "Ni vrai ni faux",
        "VRAI"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : VRAI OU VRAI. Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0392",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (A OU A) ET (B ET A) » vaut :",
      "options": [
        "FAUX",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI OU VRAI) ET (VRAI ET VRAI). Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0393",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = FAUX, « B ET (B OU C) » vaut :",
      "options": [
        "FAUX",
        "On ne peut pas savoir",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : FAUX ET (FAUX OU FAUX). Résultat : FAUX.",
      "chrono": 3
    },
    {
      "id": "ama-0394",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = VRAI, « A OU NON A » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : FAUX OU NON FAUX. Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0395",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, C = FAUX, « (C OU A) OU (A ET A) » vaut :",
      "options": [
        "VRAI",
        "Ni vrai ni faux",
        "FAUX",
        "On ne peut pas savoir"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : (FAUX OU VRAI) OU (VRAI ET VRAI). Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0396",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, « A OU (B XOR A) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "Ni vrai ni faux",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : VRAI OU (FAUX XOR VRAI). Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0397",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = VRAI, C = FAUX, « NON B OU (C ET C) » vaut :",
      "options": [
        "VRAI",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : NON VRAI OU (FAUX ET FAUX). Résultat : FAUX.",
      "chrono": 4
    },
    {
      "id": "ama-0398",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (A ET A) ET (A XOR B) » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI ET VRAI) ET (VRAI XOR VRAI). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0399",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, « (A XOR A) ET (A ET B) » vaut :",
      "options": [
        "VRAI",
        "On ne peut pas savoir",
        "Ni vrai ni faux",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI XOR VRAI) ET (VRAI ET FAUX). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0400",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = VRAI, « C ET (A ET B) » vaut :",
      "options": [
        "VRAI",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : VRAI ET (VRAI ET FAUX). Résultat : FAUX.",
      "chrono": 4
    },
    {
      "id": "ama-0401",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = VRAI, « (B ET A) ET NON A » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI ET FAUX) ET NON FAUX. Résultat : FAUX.",
      "chrono": 4
    },
    {
      "id": "ama-0402",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, C = FAUX, « (A OU A) OU (B ET B) » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "FAUX",
        "VRAI"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (VRAI OU VRAI) OU (VRAI ET VRAI). Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0403",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (B ET A) XOR (B XOR A) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : (VRAI ET VRAI) XOR (VRAI XOR VRAI). Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 5
    },
    {
      "id": "ama-0404",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = VRAI, « (A OU A) OU A » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "On ne peut pas savoir",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : (VRAI OU VRAI) OU VRAI. Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0405",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, « (A OU B) OU (A XOR A) » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "On ne peut pas savoir",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : (VRAI OU VRAI) OU (VRAI XOR VRAI). Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0406",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = FAUX, C = VRAI, « B XOR (C ET B) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : FAUX XOR (VRAI ET FAUX). Résultat : FAUX. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0407",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, « A OU A » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : VRAI OU VRAI. Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0408",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = VRAI, C = FAUX, « A OU (A XOR A) » vaut :",
      "options": [
        "VRAI",
        "FAUX",
        "On ne peut pas savoir",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : VRAI OU (VRAI XOR VRAI). Résultat : VRAI. (XOR est vrai seulement si les deux opérandes diffèrent.)",
      "chrono": 4
    },
    {
      "id": "ama-0409",
      "categorie": "Logique booléenne",
      "sous_theme": "tables_de_verite",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Pour combien des 8 combinaisons de valeurs de (A, B, C) l'expression « (B OU C) OU (C XOR C) » est-elle VRAIE ?",
      "options": [
        "7",
        "5",
        "6",
        "2"
      ],
      "bonne_reponse": 2,
      "explication": "On teste les 8 combinaisons (table de vérité) : l'expression est vraie dans 6 cas.",
      "chrono": 5
    },
    {
      "id": "ama-0410",
      "categorie": "Logique booléenne",
      "sous_theme": "tables_de_verite",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Pour combien des 8 combinaisons de valeurs de (A, B, C) l'expression « (A ET A) ET NON B » est-elle VRAIE ?",
      "options": [
        "6",
        "1",
        "3",
        "2"
      ],
      "bonne_reponse": 3,
      "explication": "On teste les 8 combinaisons (table de vérité) : l'expression est vraie dans 2 cas.",
      "chrono": 5
    },
    {
      "id": "ama-0411",
      "categorie": "Logique booléenne",
      "sous_theme": "tables_de_verite",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Pour combien des 8 combinaisons de valeurs de (A, B, C) l'expression « NON (A OU A) » est-elle VRAIE ?",
      "options": [
        "4",
        "6",
        "3",
        "5"
      ],
      "bonne_reponse": 0,
      "explication": "On teste les 8 combinaisons (table de vérité) : l'expression est vraie dans 4 cas.",
      "chrono": 5
    },
    {
      "id": "ama-0412",
      "categorie": "Logique booléenne",
      "sous_theme": "tables_de_verite",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Pour combien des 8 combinaisons de valeurs de (A, B, C) l'expression « (B ET C) OU (B OU A) » est-elle VRAIE ?",
      "options": [
        "6",
        "2",
        "7",
        "5"
      ],
      "bonne_reponse": 0,
      "explication": "On teste les 8 combinaisons (table de vérité) : l'expression est vraie dans 6 cas.",
      "chrono": 5
    },
    {
      "id": "ama-0413",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, « NON A ET NON A » vaut :",
      "options": [
        "FAUX",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : NON VRAI ET NON VRAI. Résultat : FAUX.",
      "chrono": 3
    },
    {
      "id": "ama-0414",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = VRAI, « (B OU A) ET NON B » vaut :",
      "options": [
        "VRAI",
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "FAUX"
      ],
      "bonne_reponse": 0,
      "explication": "On remplace les variables : (FAUX OU VRAI) ET NON FAUX. Résultat : VRAI.",
      "chrono": 4
    },
    {
      "id": "ama-0415",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = FAUX, « (A OU A) ET A » vaut :",
      "options": [
        "Ni vrai ni faux",
        "On ne peut pas savoir",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 3,
      "explication": "On remplace les variables : (FAUX OU FAUX) ET FAUX. Résultat : FAUX.",
      "chrono": 3
    },
    {
      "id": "ama-0416",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = VRAI, B = FAUX, C = FAUX, « A OU NON C » vaut :",
      "options": [
        "On ne peut pas savoir",
        "Ni vrai ni faux",
        "VRAI",
        "FAUX"
      ],
      "bonne_reponse": 2,
      "explication": "On remplace les variables : VRAI OU NON FAUX. Résultat : VRAI.",
      "chrono": 3
    },
    {
      "id": "ama-0417",
      "categorie": "Logique booléenne",
      "sous_theme": "expressions_booleennes",
      "niveau": "facile",
      "type": "logique",
      "enonce": "Avec A = FAUX, B = FAUX, « NON (NON B) » vaut :",
      "options": [
        "On ne peut pas savoir",
        "FAUX",
        "VRAI",
        "Ni vrai ni faux"
      ],
      "bonne_reponse": 1,
      "explication": "On remplace les variables : NON (NON FAUX). Résultat : FAUX.",
      "chrono": 3
    },
    {
      "id": "ama-0418",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "difficile",
      "type": "logique",
      "enonce": "« A OU (NON A ET B) » est équivalent à :",
      "options": [
        "NON A",
        "B",
        "A OU B",
        "A ET B"
      ],
      "bonne_reponse": 2,
      "explication": "Si A est vrai, l'expression est vraie ; si A est faux, elle vaut B. Elle est donc vraie ssi A ou B l'est : A OU B (loi d'absorption).",
      "chrono": 6
    },
    {
      "id": "ama-0419",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "« (A OU B) ET NON A » est VRAI exactement quand :",
      "options": [
        "A est VRAI et B est FAUX",
        "A est FAUX et B est VRAI",
        "A et B sont VRAIS",
        "A et B sont FAUX"
      ],
      "bonne_reponse": 1,
      "explication": "NON A impose A = FAUX, puis (A OU B) impose B = VRAI.",
      "chrono": 5
    },
    {
      "id": "ama-0420",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Quelle que soit A, « A XOR FAUX » est équivalent à :",
      "options": [
        "NON A",
        "A",
        "FAUX",
        "VRAI"
      ],
      "bonne_reponse": 1,
      "explication": "XOR avec FAUX ne change rien : A XOR FAUX = A.",
      "chrono": 4
    },
    {
      "id": "ama-0421",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Quelle que soit A, « A XOR VRAI » est équivalent à :",
      "options": [
        "FAUX",
        "NON A",
        "A",
        "VRAI"
      ],
      "bonne_reponse": 1,
      "explication": "XOR avec VRAI inverse la valeur : A XOR VRAI = NON A.",
      "chrono": 4
    },
    {
      "id": "ama-0422",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Quelle que soit A, « A OU VRAI » vaut :",
      "options": [
        "VRAI",
        "FAUX",
        "NON A",
        "A"
      ],
      "bonne_reponse": 0,
      "explication": "VRAI est l'élément absorbant de OU : A OU VRAI = VRAI.",
      "chrono": 4
    },
    {
      "id": "ama-0423",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Quelle que soit A, « A ET FAUX » vaut :",
      "options": [
        "FAUX",
        "VRAI",
        "A",
        "NON A"
      ],
      "bonne_reponse": 0,
      "explication": "FAUX est l'élément absorbant de ET : A ET FAUX = FAUX.",
      "chrono": 4
    },
    {
      "id": "ama-0424",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "Quelle que soit A, « A ET VRAI » est équivalent à :",
      "options": [
        "FAUX",
        "VRAI",
        "A",
        "NON A"
      ],
      "bonne_reponse": 2,
      "explication": "VRAI est l'élément neutre de ET : A ET VRAI = A.",
      "chrono": 4
    },
    {
      "id": "ama-0425",
      "categorie": "Logique booléenne",
      "sous_theme": "equivalences_logiques",
      "niveau": "moyen",
      "type": "logique",
      "enonce": "« NON (A XOR B) » est VRAI exactement quand :",
      "options": [
        "A et B sont VRAIS",
        "A et B sont FAUX",
        "A et B ont la même valeur",
        "A et B sont différents"
      ],
      "bonne_reponse": 2,
      "explication": "A XOR B est vrai quand A et B diffèrent ; sa négation est vraie quand A et B ont la même valeur.",
      "chrono": 5
    }
  ]
};

if (typeof module !== "undefined") module.exports = data;
