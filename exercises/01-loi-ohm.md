# Exercices 01 : tension, intensité, résistance, loi d'Ohm

> Réponds avec tes mots et **montre ton calcul**. Une réponse juste sans raisonnement ne compte qu'à moitié.
> Les corrections seront données après ta tentative.

## A. Comprendre (avec tes mots)
1. Explique la différence entre tension et intensité, sans utiliser l'analogie de l'eau.
2. Pourquoi dit-on qu'une tension se mesure « entre deux points » ? Qu'est-ce que la masse (GND) ?
3. Dans une boucle simple pile → résistance → LED → pile, le courant est-il plus fort avant ou après la LED ? Justifie.

## B. Calculer
4. Une résistance de 470 Ω est branchée sur 3,3 V. Quel courant la traverse (en mA) ?
5. Tu veux faire passer 8 mA dans une LED **verte** (Vf ≈ 2,2 V) alimentée par une broche de l'ESP32 à 3,3 V. Quelle résistance faut-il ? Quelle valeur standard choisis-tu parmi 100 Ω, 150 Ω, 220 Ω, 330 Ω, et pourquoi ?
6. Avec la LED rouge du cours (Vf ≈ 2 V) et une résistance de 330 Ω sur 3,3 V, quel courant circule ? Est-ce compatible avec la limite de prudence de l'ESP32 ?

## C. Raisonner et sécurité
7. Un camarade branche une LED directement entre une broche GPIO et GND, sans résistance. Explique ce qui risque de se passer en utilisant la loi d'Ohm.
8. Pourquoi est-ce dangereux de relier directement la broche 3V3 à GND avec un fil ?
9. Tu veux alimenter une LED depuis le port 5 V d'un câble USB, mais la piloter avec une broche de l'ESP32. Qu'est-ce qui te paraît risqué ? (Pas besoin de solution complète, donne ton hypothèse.)

## D. Expérience Wokwi
10. Résume tes observations de l'expérience du cours (section 7) : LED inversée, et effet de 220 Ω / 1 kΩ / 10 kΩ sur la luminosité. Explique-les.

---
_Mes réponses :_

