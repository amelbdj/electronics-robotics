# Cours 1 : Tension, intensité, résistance et loi d'Ohm

> Durée : environ 1 h 30. Prérequis : aucun.
> Objectif : savoir expliquer ces trois grandeurs avec tes mots et calculer l'une à partir des deux autres.

---

## 0. L'image de départ : l'eau dans des tuyaux

Imagine un château d'eau relié à un robinet par un tuyau.

- La **hauteur** du château d'eau crée une **pression** : c'est la **tension**.
- La **quantité d'eau qui passe** chaque seconde dans le tuyau : c'est l'**intensité** (le courant).
- Un **tuyau étroit** freine l'eau : c'est la **résistance**.

Cette analogie a des limites, mais elle suffit pour démarrer. Garde-la en tête.

---

## 1. La tension (U), en volts (V)

### Concept
La tension est une **différence** entre deux points. Elle indique avec quelle « force » les charges électriques sont poussées de l'un vers l'autre.

> ⚠️ Une tension se mesure **toujours entre deux points**. Dire « ce fil est à 3,3 V » veut dire en réalité « ce fil est à 3,3 V **par rapport à la masse** ».

**Vocabulaire**
- **Masse (GND, pour *ground*)** : le point de référence du circuit, choisi comme « 0 V ». C'est l'équivalent du niveau du sol pour mesurer une hauteur.
- **Potentiel** : la tension d'un point par rapport à la masse.

### Fonctionnement physique
Un métal contient des **électrons libres** : des particules de charge négative qui peuvent se déplacer d'atome en atome. Une pile ou une alimentation accumule des électrons d'un côté (borne −) et en retire de l'autre (borne +). Cette inégalité crée un **champ électrique** qui pousse les électrons à travers le circuit dès qu'un chemin existe.

### Exemples concrets
| Source | Tension |
|---|---|
| Pile AA | 1,5 V |
| Port USB | 5 V |
| Broches de l'ESP32 | **3,3 V** |
| Prise secteur | 230 V alternatif ⛔ (jamais dans nos montages) |

---

## 2. L'intensité (I), en ampères (A)

### Concept
L'intensité est le **débit** de charges électriques : combien de charges traversent un point du circuit chaque seconde.

- 1 A, c'est beaucoup pour nous. On travaille surtout en **milliampères** : 1 mA = 0,001 A.
- Une LED s'allume bien avec 2 à 10 mA.

### Fonctionnement physique
Le courant ne circule que si le **circuit est fermé** : un chemin continu part de la borne +, traverse les composants et revient à la borne −. Si le chemin est coupé (fil débranché, interrupteur ouvert), le courant s'arrête **partout** dans la boucle, pas seulement à l'endroit coupé.

> **Sens conventionnel** : on dit que le courant va du + vers le −. Les électrons, eux, vont en réalité dans l'autre sens. Ce n'est qu'une convention historique : on utilise toujours le sens + → − sur les schémas.

**Point clé** : dans une boucle simple (un seul chemin), l'intensité est **la même partout**. Le courant ne « s'use » pas en traversant un composant.

---

## 3. La résistance (R), en ohms (Ω)

### Concept
La résistance mesure à quel point un composant **s'oppose au passage du courant**.

- 1 kΩ (kilo-ohm) = 1 000 Ω.
- Un fil de cuivre : presque 0 Ω.
- L'air entre deux fils séparés : quasi infini (c'est un circuit ouvert).

### Fonctionnement physique
En avançant, les électrons « percutent » les atomes du matériau. Ces collisions freinent le courant et transforment une partie de l'énergie en **chaleur**. Plus il y a de collisions, plus la résistance est grande.

### Le composant « résistance »
Un petit cylindre avec des **anneaux de couleur** qui codent sa valeur (on apprendra le code plus tard ; Wokwi affiche la valeur directement).

- **Pas de sens** : on peut la brancher dans un sens ou dans l'autre.
- **Rôle principal pour nous** : **limiter le courant** pour protéger un composant fragile, comme une LED ou une broche de l'ESP32.

---

## 4. La loi d'Ohm

### La formule
**U = R × I**

| Grandeur | Symbole | Unité |
|---|---|---|
| Tension | U | volt (V) |
| Résistance | R | ohm (Ω) |
| Intensité | I | ampère (A) |

Elle se retourne facilement :
- **I = U / R** : je connais la tension et la résistance, je veux le courant.
- **R = U / I** : je veux un courant précis, je cherche la résistance.

### Comprendre plutôt que retenir
- À résistance égale, si je **double la tension**, le courant **double**.
- À tension égale, si je **double la résistance**, le courant est **divisé par deux**.

> ⚠️ **Piège n° 1 : les unités.** Avec des mA, convertis en A avant le calcul.
> 10 mA = 0,010 A. Donc R = 3,3 / 0,010 = 330 Ω (et pas 0,33 Ω).

### Exemple concret
Une résistance de 1 000 Ω est branchée directement sur 3,3 V.
I = 3,3 / 1 000 = 0,0033 A = **3,3 mA**.

---

## 5. Application : la LED et sa résistance

### Le composant LED
**LED** = *Light Emitting Diode*, diode électroluminescente. Une **diode** est un composant qui laisse passer le courant **dans un seul sens**.

- **Anode (A)** : patte longue, côté **+**.
- **Cathode (C)** : patte courte, côté **−**, souvent marquée par un méplat sur le boîtier.
- Branchée à l'envers : elle ne s'allume pas (sans danger à ces faibles tensions).

### Pourquoi une LED a toujours besoin d'une résistance
Une LED ne se comporte **pas** comme une résistance : une fois allumée, elle « consomme » une tension presque fixe, appelée **tension de seuil** (notée **Vf**, pour *forward voltage*), environ **2 V pour une LED rouge**. Au-delà, elle ne freine presque plus le courant. Sans résistance, le courant monte jusqu'à ce que quelque chose cède : la LED ou la broche de l'ESP32.

**Calcul de la résistance** : la résistance reçoit la tension qui « reste » après la LED.

R = (U_alimentation − Vf) / I_voulu

Avec 3,3 V, une LED rouge (Vf ≈ 2 V) et 5 mA visés :
R = (3,3 − 2) / 0,005 = 1,3 / 0,005 = **260 Ω** → on prend la valeur standard juste au-dessus : **270 Ω** ou **330 Ω**.

> Prendre une valeur **plus grande** est toujours plus sûr : la LED brille un peu moins, rien ne chauffe.

---

## 6. 🛡️ Sécurité : les limites de l'ESP32

| Règle | Pourquoi |
|---|---|
| **Jamais plus de 3,3 V sur une broche GPIO** | L'ESP32 fonctionne en 3,3 V. Appliquer 5 V sur une broche peut la détruire. |
| **Viser environ 10 à 12 mA maximum par broche** | La puce peut fournir davantage (voir la doc : réglage par défaut « 20 mA »), mais rester bas est une marge de prudence. Les broches sont fragiles et l'ensemble de la puce a aussi une limite totale. |
| **Toujours une résistance en série avec une LED** | Sans elle, le courant n'est limité par rien. |
| **Jamais de fil direct entre 3,3 V (ou une sortie) et GND** | C'est un **court-circuit** : résistance quasi nulle, donc d'après la loi d'Ohm un courant énorme. Échauffement, broche ou régulateur détruits, voire batterie qui chauffe dangereusement. |
| **Une broche GPIO ne doit jamais alimenter un moteur** | On verra en phase 4 pourquoi il faut un *driver* (circuit d'amplification). |

> **GPIO** = *General Purpose Input/Output* : une broche que le programme peut configurer en entrée (lire) ou en sortie (écrire 0 V ou 3,3 V).
>
> Wokwi est un simulateur : un mauvais branchement n'y casse rien. C'est justement pour ça qu'on y prend **dès maintenant** les bons réflexes, avant de toucher du vrai matériel.

Référence : https://docs.micropython.org/en/latest/esp32/quickref.html (section *Pins and GPIO*).

---

## 7. Expérience Wokwi (avant le TP)

But : **voir** la loi d'Ohm, sans code.

1. Ouvre le modèle MicroPython ESP32 : https://wokwi.com/projects/new/micropython-esp32
2. Ajoute (bouton **+**) une **LED** et une **résistance**.
3. Avant de brancher, **écris ton hypothèse** : la LED s'allumera-t-elle si on la relie entre la broche **3V3** et **GND** de l'ESP32, avec la résistance en série ? Et si on inverse la LED ?
4. Branche : `3V3` → résistance → anode (A) de la LED ; cathode (C) → `GND`. Lance la simulation (▶).
5. Inverse la LED. Observe. Compare avec ton hypothèse.
6. Clique sur la résistance et change sa valeur (220 Ω, 1 kΩ, 10 kΩ). Que remarques-tu sur la luminosité ? Explique avec la loi d'Ohm.

Note tes observations dans `notes/` ou directement dans ta réponse.

---

## 8. Exercices de vérification

👉 Voir [`exercises/01-loi-ohm.md`](../exercises/01-loi-ohm.md). Réponds **avant** de passer au TP. Les corrections viendront après ta tentative.

## Ce qu'il faut retenir
- Tension = différence de « pression » entre deux points (V). Intensité = débit (A). Résistance = frein (Ω).
- **U = R × I**, en convertissant les mA en A.
- Pas de circuit fermé, pas de courant.
- LED : sens obligatoire, résistance obligatoire.
- ESP32 : 3,3 V maximum, peu de courant par broche, jamais de court-circuit.
