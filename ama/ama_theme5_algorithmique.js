// Algorithmique (pseudo-code) — questions 301 à 380
const data = {
  "categorie": "AMA - Révisions",
  "questions": [
    {
      "id": "ama-0301",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 2 à 7 :\n    s <- s + i\nFin Pour",
      "options": [
        "35",
        "20",
        "27",
        "6"
      ],
      "bonne_reponse": 2,
      "explication": "On additionne les entiers de 2 à 7 : 2+3+4+5+6+7 = 27.",
      "chrono": 4
    },
    {
      "id": "ama-0302",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 3 à 6 :\n    s <- s + i\nFin Pour",
      "options": [
        "18",
        "12",
        "4",
        "25"
      ],
      "bonne_reponse": 0,
      "explication": "On additionne les entiers de 3 à 6 : 3+4+5+6 = 18.",
      "chrono": 4
    },
    {
      "id": "ama-0303",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 3 à 4 :\n    s <- s + i\nFin Pour",
      "options": [
        "3",
        "7",
        "12",
        "2"
      ],
      "bonne_reponse": 1,
      "explication": "On additionne les entiers de 3 à 4 : 3+4 = 7.",
      "chrono": 3
    },
    {
      "id": "ama-0304",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 1 à 4 :\n    s <- s + i\nFin Pour",
      "options": [
        "4",
        "6",
        "15",
        "10"
      ],
      "bonne_reponse": 3,
      "explication": "On additionne les entiers de 1 à 4 : 1+2+3+4 = 10.",
      "chrono": 3
    },
    {
      "id": "ama-0305",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 2 à 8 :\n    s <- s + i\nFin Pour",
      "options": [
        "27",
        "44",
        "7",
        "35"
      ],
      "bonne_reponse": 3,
      "explication": "On additionne les entiers de 2 à 8 : 2+3+4+5+6+7+8 = 35.",
      "chrono": 4
    },
    {
      "id": "ama-0306",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 3 à 5 :\n    s <- s + i\nFin Pour",
      "options": [
        "12",
        "3",
        "7",
        "18"
      ],
      "bonne_reponse": 0,
      "explication": "On additionne les entiers de 3 à 5 : 3+4+5 = 12.",
      "chrono": 3
    },
    {
      "id": "ama-0307",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_produit",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut p à la fin ?\np <- 10\nPour i allant de 1 à 3 :\n    p <- p * i\nFin Pour",
      "options": [
        "6",
        "16",
        "60",
        "20"
      ],
      "bonne_reponse": 2,
      "explication": "p = 10 × 1 × 2 × 3 = 60.",
      "chrono": 4
    },
    {
      "id": "ama-0308",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_produit",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut p à la fin ?\np <- 3\nPour i allant de 1 à 4 :\n    p <- p * i\nFin Pour",
      "options": [
        "24",
        "18",
        "13",
        "72"
      ],
      "bonne_reponse": 3,
      "explication": "p = 3 × 1 × 2 × 3 × 4 = 72.",
      "chrono": 4
    },
    {
      "id": "ama-0309",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_produit",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut p à la fin ?\np <- 3\nPour i allant de 1 à 3 :\n    p <- p * i\nFin Pour",
      "options": [
        "19",
        "18",
        "9",
        "6"
      ],
      "bonne_reponse": 1,
      "explication": "p = 3 × 1 × 2 × 3 = 18.",
      "chrono": 4
    },
    {
      "id": "ama-0310",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "division_entiere",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« div » : division entière)\nn <- 40\nc <- 0\nTant que n > 1 :\n    n <- n div 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "4",
        "5",
        "6",
        "20"
      ],
      "bonne_reponse": 1,
      "explication": "n évolue ainsi : 40 → 20 → 10 → 5 → 2 → 1. Il y a 5 divisions par 2, donc c = 5.",
      "chrono": 5
    },
    {
      "id": "ama-0311",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "division_entiere",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« div » : division entière)\nn <- 16\nc <- 0\nTant que n > 1 :\n    n <- n div 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "3",
        "4",
        "5",
        "8"
      ],
      "bonne_reponse": 1,
      "explication": "n évolue ainsi : 16 → 8 → 4 → 2 → 1. Il y a 4 divisions par 2, donc c = 4.",
      "chrono": 5
    },
    {
      "id": "ama-0312",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "division_entiere",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« div » : division entière)\nn <- 100\nc <- 0\nTant que n > 1 :\n    n <- n div 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "6",
        "5",
        "50",
        "7"
      ],
      "bonne_reponse": 0,
      "explication": "n évolue ainsi : 100 → 50 → 25 → 12 → 6 → 3 → 1. Il y a 6 divisions par 2, donc c = 6.",
      "chrono": 5
    },
    {
      "id": "ama-0313",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tant_que",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nn <- 1\nc <- 0\nTant que n < 1000 :\n    n <- n * 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "10",
        "500",
        "9",
        "11"
      ],
      "bonne_reponse": 0,
      "explication": "n évolue ainsi : 1 → 2 → 4 → 8 → 16 → 32 → 64 → 128 → 256 → 512 → 1024. La boucle s'arrête quand n ≥ 1000, après 10 doublements : c = 10.",
      "chrono": 5
    },
    {
      "id": "ama-0314",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tant_que",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nn <- 3\nc <- 0\nTant que n < 500 :\n    n <- n * 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "8",
        "9",
        "250",
        "7"
      ],
      "bonne_reponse": 0,
      "explication": "n évolue ainsi : 3 → 6 → 12 → 24 → 48 → 96 → 192 → 384 → 768. La boucle s'arrête quand n ≥ 500, après 8 doublements : c = 8.",
      "chrono": 5
    },
    {
      "id": "ama-0315",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tant_que",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nn <- 5\nc <- 0\nTant que n < 1000 :\n    n <- n * 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "9",
        "7",
        "500",
        "8"
      ],
      "bonne_reponse": 3,
      "explication": "n évolue ainsi : 5 → 10 → 20 → 40 → 80 → 160 → 320 → 640 → 1280. La boucle s'arrête quand n ≥ 1000, après 8 doublements : c = 8.",
      "chrono": 5
    },
    {
      "id": "ama-0316",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tant_que",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nn <- 3\nc <- 0\nTant que n < 100 :\n    n <- n * 2\n    c <- c + 1\nFin Tant que",
      "options": [
        "5",
        "6",
        "7",
        "50"
      ],
      "bonne_reponse": 1,
      "explication": "n évolue ainsi : 3 → 6 → 12 → 24 → 48 → 96 → 192. La boucle s'arrête quand n ≥ 100, après 6 doublements : c = 6.",
      "chrono": 5
    },
    {
      "id": "ama-0317",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 8\ny <- 4\ny <- x + y\nx <- y * 2 - 2",
      "options": [
        "22",
        "6",
        "14",
        "0"
      ],
      "bonne_reponse": 0,
      "explication": "y = 8 + 4 = 12 ; puis x = 12 × 2 − 2 = 22.",
      "chrono": 4
    },
    {
      "id": "ama-0318",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 2\ny <- 3\ny <- x + y\nx <- y * 3 - 3",
      "options": [
        "0",
        "3",
        "12",
        "6"
      ],
      "bonne_reponse": 2,
      "explication": "y = 2 + 3 = 5 ; puis x = 5 × 3 − 3 = 12.",
      "chrono": 4
    },
    {
      "id": "ama-0319",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 3\ny <- 9\ny <- x + y\nx <- y * 3 - 4",
      "options": [
        "5",
        "32",
        "23",
        "−12"
      ],
      "bonne_reponse": 1,
      "explication": "y = 3 + 9 = 12 ; puis x = 12 × 3 − 4 = 32.",
      "chrono": 4
    },
    {
      "id": "ama-0320",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 2\ny <- 4\ny <- x + y\nx <- y * 2 - 4",
      "options": [
        "4",
        "0",
        "8",
        "−12"
      ],
      "bonne_reponse": 2,
      "explication": "y = 2 + 4 = 6 ; puis x = 6 × 2 − 4 = 8.",
      "chrono": 4
    },
    {
      "id": "ama-0321",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 5\ny <- 5\ny <- x + y\nx <- y * 2 - 3",
      "options": [
        "18",
        "−10",
        "17",
        "7"
      ],
      "bonne_reponse": 2,
      "explication": "y = 5 + 5 = 10 ; puis x = 10 × 2 − 3 = 17.",
      "chrono": 4
    },
    {
      "id": "ama-0322",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "affectations",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut x à la fin ?\nx <- 5\ny <- 4\ny <- x + y\nx <- y * 2 - 3",
      "options": [
        "5",
        "−9",
        "7",
        "15"
      ],
      "bonne_reponse": 3,
      "explication": "y = 5 + 4 = 9 ; puis x = 9 × 2 − 3 = 15.",
      "chrono": 4
    },
    {
      "id": "ama-0323",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditionnelle",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Avec a = 7, que vaut b à la fin ?\nSi a > 8 alors\n    b <- a * 2\nSinon\n    b <- a + 10\nFin Si",
      "options": [
        "8",
        "7",
        "17",
        "14"
      ],
      "bonne_reponse": 2,
      "explication": "7 > 8 est faux, donc b = a + 10 = 17.",
      "chrono": 3
    },
    {
      "id": "ama-0324",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditionnelle",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Avec a = 3, que vaut b à la fin ?\nSi a > 13 alors\n    b <- a * 2\nSinon\n    b <- a + 10\nFin Si",
      "options": [
        "6",
        "14",
        "13",
        "3"
      ],
      "bonne_reponse": 2,
      "explication": "3 > 13 est faux, donc b = a + 10 = 13.",
      "chrono": 3
    },
    {
      "id": "ama-0325",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditionnelle",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Avec a = 10, que vaut b à la fin ?\nSi a > 14 alors\n    b <- a * 2\nSinon\n    b <- a + 10\nFin Si",
      "options": [
        "20",
        "10",
        "14",
        "21"
      ],
      "bonne_reponse": 0,
      "explication": "10 > 14 est faux, donc b = a + 10 = 20.",
      "chrono": 3
    },
    {
      "id": "ama-0326",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditionnelle",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Avec a = 11, que vaut b à la fin ?\nSi a > 12 alors\n    b <- a * 2\nSinon\n    b <- a + 10\nFin Si",
      "options": [
        "21",
        "22",
        "12",
        "11"
      ],
      "bonne_reponse": 0,
      "explication": "11 > 12 est faux, donc b = a + 10 = 21.",
      "chrono": 3
    },
    {
      "id": "ama-0327",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditionnelle",
      "niveau": "facile",
      "type": "algorithme",
      "enonce": "Avec a = 10, que vaut b à la fin ?\nSi a > 9 alors\n    b <- a * 2\nSinon\n    b <- a + 10\nFin Si",
      "options": [
        "10",
        "21",
        "20",
        "9"
      ],
      "bonne_reponse": 2,
      "explication": "10 > 9 est vrai, donc b = a × 2 = 20.",
      "chrono": 3
    },
    {
      "id": "ama-0328",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "modulo",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« mod » : reste de la division)\nc <- 0\nPour i allant de 1 à 20 :\n    Si i mod 3 = 0 alors c <- c + 1\nFin Pour",
      "options": [
        "3",
        "6",
        "14",
        "7"
      ],
      "bonne_reponse": 1,
      "explication": "On compte les multiples de 3 entre 1 et 20 : 6.",
      "chrono": 4
    },
    {
      "id": "ama-0329",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "modulo",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« mod » : reste de la division)\nc <- 0\nPour i allant de 1 à 12 :\n    Si i mod 4 = 0 alors c <- c + 1\nFin Pour",
      "options": [
        "3",
        "4",
        "2",
        "9"
      ],
      "bonne_reponse": 0,
      "explication": "On compte les multiples de 4 entre 1 et 12 : 3.",
      "chrono": 4
    },
    {
      "id": "ama-0330",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "modulo",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ? (« mod » : reste de la division)\nc <- 0\nPour i allant de 1 à 15 :\n    Si i mod 2 = 0 alors c <- c + 1\nFin Pour",
      "options": [
        "8",
        "6",
        "2",
        "7"
      ],
      "bonne_reponse": 3,
      "explication": "On compte les multiples de 2 entre 1 et 15 : 7.",
      "chrono": 4
    },
    {
      "id": "ama-0331",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucles_imbriquees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 2 :\n    Pour j allant de 1 à 5 :\n        c <- c + 1\n    Fin Pour\nFin Pour",
      "options": [
        "7",
        "5",
        "10",
        "11"
      ],
      "bonne_reponse": 2,
      "explication": "Le compteur est incrémenté 2 × 5 = 10 fois.",
      "chrono": 4
    },
    {
      "id": "ama-0332",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucles_imbriquees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 3 :\n    Pour j allant de 1 à 5 :\n        c <- c + 1\n    Fin Pour\nFin Pour",
      "options": [
        "5",
        "16",
        "15",
        "8"
      ],
      "bonne_reponse": 2,
      "explication": "Le compteur est incrémenté 3 × 5 = 15 fois.",
      "chrono": 4
    },
    {
      "id": "ama-0333",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucles_imbriquees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 4 :\n    Pour j allant de 1 à 6 :\n        c <- c + 1\n    Fin Pour\nFin Pour",
      "options": [
        "24",
        "6",
        "10",
        "25"
      ],
      "bonne_reponse": 0,
      "explication": "Le compteur est incrémenté 4 × 6 = 24 fois.",
      "chrono": 4
    },
    {
      "id": "ama-0334",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "minimum_tableau",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [1, 11, 12, 3, 14], que renvoie cet algorithme ?\nm <- T[1]\nPour chaque x dans T :\n    Si x < m alors m <- x\nFin Pour\nRenvoyer m",
      "options": [
        "11",
        "1",
        "14",
        "2"
      ],
      "bonne_reponse": 1,
      "explication": "L'algorithme renvoie le minimum du tableau : 1.",
      "chrono": 4
    },
    {
      "id": "ama-0335",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "minimum_tableau",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [2, 15, 3, 10, 14], que renvoie cet algorithme ?\nm <- T[1]\nPour chaque x dans T :\n    Si x < m alors m <- x\nFin Pour\nRenvoyer m",
      "options": [
        "3",
        "2",
        "15",
        "14"
      ],
      "bonne_reponse": 1,
      "explication": "L'algorithme renvoie le minimum du tableau : 2.",
      "chrono": 4
    },
    {
      "id": "ama-0336",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 2 à 6 :\n    s <- s + i\nFin Pour",
      "options": [
        "5",
        "14",
        "27",
        "20"
      ],
      "bonne_reponse": 3,
      "explication": "On additionne les entiers de 2 à 6 : 2+3+4+5+6 = 20.",
      "chrono": 4
    },
    {
      "id": "ama-0337",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 2 à 5 :\n    s <- s + i\nFin Pour",
      "options": [
        "14",
        "9",
        "4",
        "20"
      ],
      "bonne_reponse": 0,
      "explication": "On additionne les entiers de 2 à 5 : 2+3+4+5 = 14.",
      "chrono": 4
    },
    {
      "id": "ama-0338",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 1 à 6 :\n    s <- s + i\nFin Pour",
      "options": [
        "21",
        "15",
        "6",
        "28"
      ],
      "bonne_reponse": 0,
      "explication": "On additionne les entiers de 1 à 6 : 1+2+3+4+5+6 = 21.",
      "chrono": 4
    },
    {
      "id": "ama-0339",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_somme",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\ns <- 0\nPour i allant de 3 à 8 :\n    s <- s + i\nFin Pour",
      "options": [
        "25",
        "33",
        "42",
        "6"
      ],
      "bonne_reponse": 1,
      "explication": "On additionne les entiers de 3 à 8 : 3+4+5+6+7+8 = 33.",
      "chrono": 4
    },
    {
      "id": "ama-0340",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_produit",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut p à la fin ?\np <- 3\nPour i allant de 1 à 5 :\n    p <- p * i\nFin Pour",
      "options": [
        "18",
        "360",
        "120",
        "72"
      ],
      "bonne_reponse": 1,
      "explication": "p = 3 × 1 × 2 × 3 × 4 × 5 = 360.",
      "chrono": 4
    },
    {
      "id": "ama-0341",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "recursivite",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Que renvoie f(6) ?\nFonction f(n) :\n    Si n = 0 alors Renvoyer 0\n    Renvoyer n + f(n - 1)",
      "options": [
        "21",
        "15",
        "720",
        "6"
      ],
      "bonne_reponse": 0,
      "explication": "f(n) = n + (n−1) + … + 1 = 6+5+4+3+2+1 = 21.",
      "chrono": 6
    },
    {
      "id": "ama-0342",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "recursivite",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Que renvoie f(6) ?\nFonction f(n) :\n    Si n = 0 alors Renvoyer 1\n    Renvoyer 2 * f(n - 1)",
      "options": [
        "36",
        "12",
        "32",
        "64"
      ],
      "bonne_reponse": 3,
      "explication": "f(0) = 1 et chaque appel double : f(6) = 2^6 = 64.",
      "chrono": 6
    },
    {
      "id": "ama-0343",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "recursivite",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Que renvoie f(4) ?\nFonction f(n) :\n    Si n = 0 alors Renvoyer 1\n    Renvoyer 2 * f(n - 1)",
      "options": [
        "15",
        "17",
        "8",
        "16"
      ],
      "bonne_reponse": 3,
      "explication": "f(0) = 1 et chaque appel double : f(4) = 2^4 = 16.",
      "chrono": 6
    },
    {
      "id": "ama-0344",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "recursivite",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Que renvoie f(3) ?\nFonction f(n) :\n    Si n = 0 alors Renvoyer 1\n    Renvoyer 2 * f(n - 1)",
      "options": [
        "4",
        "9",
        "6",
        "8"
      ],
      "bonne_reponse": 3,
      "explication": "f(0) = 1 et chaque appel double : f(3) = 2^3 = 8.",
      "chrono": 6
    },
    {
      "id": "ama-0345",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [12, 18, 22, 23, 3, 17] (indices à partir de 1), que vaut T[5] + T[3] ?",
      "options": [
        "25",
        "40",
        "8",
        "41"
      ],
      "bonne_reponse": 0,
      "explication": "T[5] = 3 et T[3] = 22, donc la somme vaut 25.",
      "chrono": 4
    },
    {
      "id": "ama-0346",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [18, 25, 19, 28, 7, 17] (indices à partir de 1), que vaut T[2] + T[6] ?",
      "options": [
        "37",
        "42",
        "8",
        "25"
      ],
      "bonne_reponse": 1,
      "explication": "T[2] = 25 et T[6] = 17, donc la somme vaut 42.",
      "chrono": 4
    },
    {
      "id": "ama-0347",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [19, 20, 24, 1, 15, 16] (indices à partir de 1), que vaut T[1] + T[5] ?",
      "options": [
        "36",
        "6",
        "34",
        "35"
      ],
      "bonne_reponse": 2,
      "explication": "T[1] = 19 et T[5] = 15, donc la somme vaut 34.",
      "chrono": 4
    },
    {
      "id": "ama-0348",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [4, 8, 3, 15, 11, 16] (indices à partir de 1), que vaut T[1] + T[4] ?",
      "options": [
        "19",
        "20",
        "5",
        "18"
      ],
      "bonne_reponse": 0,
      "explication": "T[1] = 4 et T[4] = 15, donc la somme vaut 19.",
      "chrono": 4
    },
    {
      "id": "ama-0349",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [2, 4, 13, 20, 27, 16] (indices à partir de 1), que vaut T[4] + T[3] ?",
      "options": [
        "47",
        "7",
        "33",
        "17"
      ],
      "bonne_reponse": 2,
      "explication": "T[4] = 20 et T[3] = 13, donc la somme vaut 33.",
      "chrono": 4
    },
    {
      "id": "ama-0350",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "inversion_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut r à la fin ? (« mod » : reste ; « div » : quotient entier)\nn <- 376\nr <- 0\nTant que n > 0 :\n    r <- r * 10 + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "673",
        "376",
        "763",
        "16"
      ],
      "bonne_reponse": 0,
      "explication": "L'algorithme renverse les chiffres de 376 : r = 673.",
      "chrono": 5
    },
    {
      "id": "ama-0351",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "inversion_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut r à la fin ? (« mod » : reste ; « div » : quotient entier)\nn <- 561\nr <- 0\nTant que n > 0 :\n    r <- r * 10 + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "561",
        "165",
        "615",
        "12"
      ],
      "bonne_reponse": 1,
      "explication": "L'algorithme renverse les chiffres de 561 : r = 165.",
      "chrono": 5
    },
    {
      "id": "ama-0352",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "inversion_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut r à la fin ? (« mod » : reste ; « div » : quotient entier)\nn <- 625\nr <- 0\nTant que n > 0 :\n    r <- r * 10 + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "625",
        "13",
        "256",
        "526"
      ],
      "bonne_reponse": 3,
      "explication": "L'algorithme renverse les chiffres de 625 : r = 526.",
      "chrono": 5
    },
    {
      "id": "ama-0353",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "inversion_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut r à la fin ? (« mod » : reste ; « div » : quotient entier)\nn <- 348\nr <- 0\nTant que n > 0 :\n    r <- r * 10 + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "843",
        "483",
        "15",
        "348"
      ],
      "bonne_reponse": 0,
      "explication": "L'algorithme renverse les chiffres de 348 : r = 843.",
      "chrono": 5
    },
    {
      "id": "ama-0354",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "inversion_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut r à la fin ? (« mod » : reste ; « div » : quotient entier)\nn <- 613\nr <- 0\nTant que n > 0 :\n    r <- r * 10 + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "10",
        "613",
        "136",
        "316"
      ],
      "bonne_reponse": 3,
      "explication": "L'algorithme renverse les chiffres de 613 : r = 316.",
      "chrono": 5
    },
    {
      "id": "ama-0355",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "somme_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\nn <- 7164\ns <- 0\nTant que n > 0 :\n    s <- s + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "4 617",
        "25",
        "4",
        "18"
      ],
      "bonne_reponse": 3,
      "explication": "On additionne les chiffres de 7164 : 7+1+6+4 = 18.",
      "chrono": 5
    },
    {
      "id": "ama-0356",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "somme_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\nn <- 8363\ns <- 0\nTant que n > 0 :\n    s <- s + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "3 638",
        "28",
        "4",
        "20"
      ],
      "bonne_reponse": 3,
      "explication": "On additionne les chiffres de 8363 : 8+3+6+3 = 20.",
      "chrono": 5
    },
    {
      "id": "ama-0357",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "somme_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\nn <- 9618\ns <- 0\nTant que n > 0 :\n    s <- s + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "4",
        "33",
        "24",
        "8 169"
      ],
      "bonne_reponse": 2,
      "explication": "On additionne les chiffres de 9618 : 9+6+1+8 = 24.",
      "chrono": 5
    },
    {
      "id": "ama-0358",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "somme_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\nn <- 2050\ns <- 0\nTant que n > 0 :\n    s <- s + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "502",
        "7",
        "4",
        "9"
      ],
      "bonne_reponse": 1,
      "explication": "On additionne les chiffres de 2050 : 2+0+5+0 = 7.",
      "chrono": 5
    },
    {
      "id": "ama-0359",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "somme_chiffres",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut s à la fin ?\nn <- 7740\ns <- 0\nTant que n > 0 :\n    s <- s + n mod 10\n    n <- n div 10\nFin Tant que",
      "options": [
        "25",
        "4",
        "18",
        "477"
      ],
      "bonne_reponse": 2,
      "explication": "On additionne les chiffres de 7740 : 7+7+4+0 = 18.",
      "chrono": 5
    },
    {
      "id": "ama-0360",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conversion_binaire",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Avec B = [1, 0, 0, 1, 0], que vaut v à la fin ?\nv <- 0\nPour chaque b dans B :\n    v <- v * 2 + b\nFin Pour",
      "options": [
        "9",
        "10 010",
        "18",
        "2"
      ],
      "bonne_reponse": 2,
      "explication": "L'algorithme lit le nombre binaire 10010 : valeur décimale 18.",
      "chrono": 6
    },
    {
      "id": "ama-0361",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conversion_binaire",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Avec B = [1, 1, 1, 1], que vaut v à la fin ?\nv <- 0\nPour chaque b dans B :\n    v <- v * 2 + b\nFin Pour",
      "options": [
        "16",
        "15",
        "4",
        "1 111"
      ],
      "bonne_reponse": 1,
      "explication": "L'algorithme lit le nombre binaire 1111 : valeur décimale 15.",
      "chrono": 6
    },
    {
      "id": "ama-0362",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conversion_binaire",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Avec B = [1, 1, 0, 1], que vaut v à la fin ?\nv <- 0\nPour chaque b dans B :\n    v <- v * 2 + b\nFin Pour",
      "options": [
        "3",
        "1 101",
        "13",
        "11"
      ],
      "bonne_reponse": 2,
      "explication": "L'algorithme lit le nombre binaire 1101 : valeur décimale 13.",
      "chrono": 6
    },
    {
      "id": "ama-0363",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conversion_binaire",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Avec B = [1, 1, 1, 0, 1], que vaut v à la fin ?\nv <- 0\nPour chaque b dans B :\n    v <- v * 2 + b\nFin Pour",
      "options": [
        "4",
        "11 101",
        "29",
        "23"
      ],
      "bonne_reponse": 2,
      "explication": "L'algorithme lit le nombre binaire 11101 : valeur décimale 29.",
      "chrono": 6
    },
    {
      "id": "ama-0364",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditions_composees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 20 :\n    Si i mod 4 = 0 OU i mod 5 = 0 alors\n        c <- c + 1\nFin Pour",
      "options": [
        "9",
        "8",
        "12",
        "1"
      ],
      "bonne_reponse": 1,
      "explication": "Entiers de 1 à 20 divisibles par 4 ou 5 : 4, 5, 8, 10, 12, 15, 16, 20, soit 8.",
      "chrono": 5
    },
    {
      "id": "ama-0365",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditions_composees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 12 :\n    Si i mod 3 = 0 OU i mod 7 = 0 alors\n        c <- c + 1\nFin Pour",
      "options": [
        "5",
        "7",
        "0",
        "6"
      ],
      "bonne_reponse": 0,
      "explication": "Entiers de 1 à 12 divisibles par 3 ou 7 : 3, 6, 7, 9, 12, soit 5.",
      "chrono": 5
    },
    {
      "id": "ama-0366",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditions_composees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 12 :\n    Si i mod 5 = 0 OU i mod 4 = 0 alors\n        c <- c + 1\nFin Pour",
      "options": [
        "5",
        "6",
        "7",
        "0"
      ],
      "bonne_reponse": 0,
      "explication": "Entiers de 1 à 12 divisibles par 5 ou 4 : 4, 5, 8, 10, 12, soit 5.",
      "chrono": 5
    },
    {
      "id": "ama-0367",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditions_composees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 12 :\n    Si i mod 5 = 0 OU i mod 7 = 0 alors\n        c <- c + 1\nFin Pour",
      "options": [
        "0",
        "9",
        "4",
        "3"
      ],
      "bonne_reponse": 3,
      "explication": "Entiers de 1 à 12 divisibles par 5 ou 7 : 5, 7, 10, soit 3.",
      "chrono": 5
    },
    {
      "id": "ama-0368",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "conditions_composees",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que vaut c à la fin ?\nc <- 0\nPour i allant de 1 à 15 :\n    Si i mod 2 = 0 OU i mod 4 = 0 alors\n        c <- c + 1\nFin Pour",
      "options": [
        "8",
        "3",
        "10",
        "7"
      ],
      "bonne_reponse": 3,
      "explication": "Entiers de 1 à 15 divisibles par 2 ou 4 : 2, 4, 6, 8, 10, 12, 14, soit 7.",
      "chrono": 5
    },
    {
      "id": "ama-0369",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_avec_pas",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Combien de fois l'instruction « Afficher » est-elle exécutée ?\nPour i allant de 3 à 18 par pas de 2 :\n    Afficher(i)\nFin Pour",
      "options": [
        "9",
        "7",
        "8",
        "16"
      ],
      "bonne_reponse": 2,
      "explication": "i prend les valeurs 3, 5, 7, 9, 11, 13, 15, 17, soit 8 exécutions.",
      "chrono": 5
    },
    {
      "id": "ama-0370",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_avec_pas",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Combien de fois l'instruction « Afficher » est-elle exécutée ?\nPour i allant de 0 à 22 par pas de 3 :\n    Afficher(i)\nFin Pour",
      "options": [
        "7",
        "8",
        "23",
        "9"
      ],
      "bonne_reponse": 1,
      "explication": "i prend les valeurs 0, 3, 6, 9, 12, 15, 18, 21, soit 8 exécutions.",
      "chrono": 5
    },
    {
      "id": "ama-0371",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_avec_pas",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Combien de fois l'instruction « Afficher » est-elle exécutée ?\nPour i allant de 0 à 30 par pas de 3 :\n    Afficher(i)\nFin Pour",
      "options": [
        "10",
        "11",
        "31",
        "12"
      ],
      "bonne_reponse": 1,
      "explication": "i prend les valeurs 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, soit 11 exécutions.",
      "chrono": 5
    },
    {
      "id": "ama-0372",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "boucle_avec_pas",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Combien de fois l'instruction « Afficher » est-elle exécutée ?\nPour i allant de 0 à 25 par pas de 4 :\n    Afficher(i)\nFin Pour",
      "options": [
        "6",
        "8",
        "7",
        "26"
      ],
      "bonne_reponse": 2,
      "explication": "i prend les valeurs 0, 4, 8, 12, 16, 20, 24, soit 7 exécutions.",
      "chrono": 5
    },
    {
      "id": "ama-0373",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "algorithme_euclide",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que renvoie cet algorithme avec a = 48 et b = 18 ?\nTant que b différent de 0 :\n    r <- a mod b\n    a <- b\n    b <- r\nFin Tant que\nRenvoyer a",
      "options": [
        "12",
        "144",
        "1",
        "6"
      ],
      "bonne_reponse": 3,
      "explication": "C'est l'algorithme d'Euclide : il renvoie le PGCD de 48 et 18, soit 6.",
      "chrono": 5
    },
    {
      "id": "ama-0374",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "algorithme_euclide",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Que renvoie cet algorithme avec a = 90 et b = 24 ?\nTant que b différent de 0 :\n    r <- a mod b\n    a <- b\n    b <- r\nFin Tant que\nRenvoyer a",
      "options": [
        "1",
        "6",
        "18",
        "360"
      ],
      "bonne_reponse": 1,
      "explication": "C'est l'algorithme d'Euclide : il renvoie le PGCD de 90 et 24, soit 6.",
      "chrono": 5
    },
    {
      "id": "ama-0375",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "min_max",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec a = 0, b = 9 et c = -6, que renvoie max(min(a, b), c) ?",
      "options": [
        "3",
        "−6",
        "9",
        "0"
      ],
      "bonne_reponse": 3,
      "explication": "min(0, 9) = 0 ; max(0, -6) = 0.",
      "chrono": 4
    },
    {
      "id": "ama-0376",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "min_max",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec a = 2, b = -3 et c = -4, que renvoie max(min(a, b), c) ?",
      "options": [
        "−5",
        "2",
        "−4",
        "−3"
      ],
      "bonne_reponse": 3,
      "explication": "min(2, -3) = -3 ; max(-3, -4) = -3.",
      "chrono": 4
    },
    {
      "id": "ama-0377",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "min_max",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec a = -6, b = 4 et c = 12, que renvoie max(min(a, b), c) ?",
      "options": [
        "4",
        "12",
        "10",
        "−6"
      ],
      "bonne_reponse": 1,
      "explication": "min(-6, 4) = -6 ; max(-6, 12) = 12.",
      "chrono": 4
    },
    {
      "id": "ama-0378",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "recursivite",
      "niveau": "difficile",
      "type": "algorithme",
      "enonce": "Que renvoie f(5) ?\nFonction f(n) :\n    Si n = 0 alors Renvoyer 1\n    Renvoyer 2 * f(n - 1)",
      "options": [
        "10",
        "25",
        "32",
        "16"
      ],
      "bonne_reponse": 2,
      "explication": "f(0) = 1 et chaque appel double : f(5) = 2^5 = 32.",
      "chrono": 6
    },
    {
      "id": "ama-0379",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [25, 16, 12, 3, 6, 28] (indices à partir de 1), que vaut T[6] + T[2] ?",
      "options": [
        "31",
        "37",
        "8",
        "44"
      ],
      "bonne_reponse": 3,
      "explication": "T[6] = 28 et T[2] = 16, donc la somme vaut 44.",
      "chrono": 4
    },
    {
      "id": "ama-0380",
      "categorie": "Algorithmique (pseudo-code)",
      "sous_theme": "tableaux",
      "niveau": "moyen",
      "type": "algorithme",
      "enonce": "Avec T = [12, 29, 21, 11, 24, 22] (indices à partir de 1), que vaut T[4] + T[3] ?",
      "options": [
        "32",
        "50",
        "35",
        "7"
      ],
      "bonne_reponse": 0,
      "explication": "T[4] = 11 et T[3] = 21, donc la somme vaut 32.",
      "chrono": 4
    }
  ]
};

if (typeof module !== "undefined") module.exports = data;
