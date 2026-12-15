# TP 1 : Faire clignoter une LED avec un ESP32 et MicroPython (Wokwi)

> Durée : 1 h 30 à 2 h. Prérequis : cours 1 et exercices 01 tentés.
> Ce fichier suit le modèle de fiche projet. Les parties marquées ✍️ sont **à remplir par toi**.

## 1. Objectif
Faire clignoter une LED externe (allumée 0,5 s, éteinte 0,5 s) commandée par une broche GPIO de l'ESP32, en MicroPython, sur Wokwi.

## 2. Notions mobilisées
- Loi d'Ohm et résistance de LED (cours 1).
- **Sortie numérique** : une broche GPIO configurée en sortie vaut soit 0 V (niveau bas, `0`), soit 3,3 V (niveau haut, `1`).
- **Boucle infinie** : un microcontrôleur n'a pas de système d'exploitation qui « termine » le programme ; il exécute souvent la même boucle tant qu'il est alimenté.

## 3. Compatibilité vérifiée dans la doc officielle
| Élément | Pris en charge ? | Source |
|---|---|---|
| Carte ESP32-DevKitC V4 | Oui, GPIO simulés | https://docs.wokwi.com/guides/esp32 |
| Modèle de projet MicroPython ESP32 | Oui | https://wokwi.com/projects/new/micropython-esp32 |
| LED (`wokwi-led`, broches A et C) | Oui | https://docs.wokwi.com/parts/wokwi-led |
| Résistance (`wokwi-resistor`) | Oui | https://docs.wokwi.com/parts/wokwi-resistor |
| `machine.Pin`, `time.sleep` | Oui, MicroPython ESP32 | https://docs.micropython.org/en/latest/esp32/quickref.html |

Le guide ESP32 de Wokwi renvoie lui-même vers ce modèle MicroPython et vers un exemple officiel de clignotement (à ne regarder qu'après ton propre essai). Le guide général https://docs.wokwi.com/guides/micropython parle surtout du Raspberry Pi Pico, mais le principe est le même : le programme lancé est `main.py`, et appuyer sur Ctrl+C dans le terminal donne accès au REPL (invite de commande MicroPython).

## 4. Composants
| Composant | Quantité | Rôle | Valeur |
|---|---|---|---|
| ESP32-DevKitC V4 | 1 | Microcontrôleur qui exécute le programme | 3,3 V |
| LED rouge | 1 | Indicateur lumineux | Vf ≈ 2 V |
| Résistance | 1 | ✍️ Rôle : … | ✍️ Valeur calculée : … |

---

## 5. Déroulé guidé

### Étape 1 : Créer le projet
1. Ouvre https://wokwi.com/projects/new/micropython-esp32 (crée un compte gratuit pour pouvoir sauvegarder).
2. Observe l'écran : à gauche l'éditeur (`main.py`), à droite le schéma avec l'ESP32.
3. Repère sur la carte les broches **GND** et quelques broches numérotées (**D25, D26, D27, D32, D33**…). Le chiffre est le numéro de GPIO.

### Étape 2 : Choisir la broche (réfléchis avant)
Toutes les broches ne se valent pas. D'après la doc MicroPython :
- les GPIO **34 à 39** sont **en entrée seulement** ;
- les GPIO **6 à 11, 16 et 17** servent à la mémoire flash interne : à éviter ;
- les GPIO **1 et 3** servent à la communication avec l'ordinateur (REPL).

✍️ **Question** : peut-on utiliser le GPIO 35 pour allumer une LED ? Pourquoi ?
Choisis une broche parmi **25, 26, 27, 32, 33** et note-la ici : GPIO …

### Étape 3 : Calculer la résistance
✍️ Avec la méthode du cours (3,3 V, LED rouge, viser 5 mA environ), calcule la résistance et choisis une valeur standard. Écris ton calcul.

### Étape 4 : Câbler
1. Ajoute une LED et une résistance avec le bouton **+**.
2. Règle la valeur de la résistance (clic dessus).
3. Relie : **GPIO choisi → résistance → anode (A) de la LED**, puis **cathode (C) → GND**.
   Astuce : dans Wokwi, survole une patte pour voir son nom.
4. ✍️ Avant d'écrire du code : si on lance la simulation maintenant, la LED s'allume-t-elle ? Pourquoi ?

### Étape 5 : Écrire le programme (squelette à compléter)
Efface le contenu de `main.py` et complète ce squelette. Utilise la référence rapide MicroPython pour trouver les bonnes instructions :
https://docs.micropython.org/en/latest/esp32/quickref.html (sections *Pins and GPIO* et *Delay and timing*).

```python
from machine import Pin   # module qui donne accès aux broches
import time               # module pour les pauses

led = ...                 # 1. crée un objet Pin sur TON GPIO, configuré en SORTIE

while True:               # 2. boucle infinie
    ...                   #    allume la LED
    ...                   #    attends 0,5 s
    ...                   #    éteins la LED
    ...                   #    attends 0,5 s
```

Lance la simulation (▶). Si ça ne marche pas, ne regarde pas tout de suite d'autres exemples : lis le message d'erreur dans le terminal en bas et formule une hypothèse.

### Étape 6 : Expérimenter
✍️ Pour chaque essai, écris d'abord ce que tu **prévois**, puis ce que tu **observes** :
1. Change les pauses en 0,1 s. Puis en 0,01 s. Que voit-on à 0,01 s, et pourquoi ?
2. Inverse la LED dans le schéma.
3. Branche la résistance côté cathode (GPIO → LED → résistance → GND) au lieu de côté anode. Est-ce que ça change quelque chose ? Explique avec la notion de boucle simple.
4. Bonus : fais un motif « deux flashs rapides, une pause longue ».

### Étape 7 : Sauvegarder
1. Clique sur **Save** dans Wokwi et note le lien ici : ✍️ …
2. Copie ton code dans `esp32/tp01-led-clignotante/main.py`.
3. (Facultatif aujourd'hui) Premier commit Git : `git init`, `git add .`, `git commit -m "TP1 : LED clignotante"`.

---

## 6. Sécurité ✍️
Explique en 2 ou 3 phrases pourquoi ce montage ne met pas l'ESP32 en danger (tension, courant calculé).

## 7. Difficultés rencontrées ✍️

## 8. Solutions apportées ✍️

## 9. Améliorations possibles ✍️

## 10. Validation du TP
Envoie-moi dans le fil :
1. Ton calcul de résistance et ton choix de broche (avec la raison).
2. Ton code.
3. Tes réponses aux questions ✍️ des étapes 2, 4 et 6.
4. Une explication, avec tes mots, de ce que fait **chaque ligne** du code.

Je corrigerai, puis on passera à la séance suivante (puissance, circuits ouverts/fermés) seulement quand tout sera clair.
