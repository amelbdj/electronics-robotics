# electronics-robotics

Mon carnet d'apprentissage en électronique, systèmes embarqués et robotique.

- **Plateforme** : ESP32 (carte ESP32-DevKitC V4 simulée)
- **Langage principal** : MicroPython
- **Simulation** : [Wokwi](https://wokwi.com/) avant tout achat de matériel
- **Outils** : VS Code + Git/GitHub
- **Rythme** : 3 à 5 h par semaine

## Organisation

| Dossier | Contenu |
|---|---|
| `fundamentals/` | Cours de la phase 1 : électricité, composants, schémas |
| `esp32/` | Cours et TP de la phase 2 : GPIO, PWM, ADC, série, MicroPython |
| `sensors/` | Phase 3 : capteurs et protocoles (I2C, SPI, UART, Wi-Fi) |
| `actuators/` | Phase 4 : servos, moteurs, drivers, relais, alimentation |
| `robotics/` | Phase 5 : déplacement, évitement, boucles de contrôle |
| `projects/` | Phase 6 : projets personnels, une fiche par projet |
| `exercises/` | Exercices de vérification (mes réponses, puis les corrections) |
| `notes/` | Programme, glossaire, notes libres |
| `platform/` | Ma plateforme web (cours, planning, progression) : voir [`platform/README.md`](platform/README.md) |

Règle simple : **un dossier par TP ou projet**, contenant un `README.md` rempli à partir du modèle
[`projects/_modele-fiche-projet.md`](projects/_modele-fiche-projet.md), le code (`main.py`) et le schéma Wokwi (`diagram.json` ou lien du projet).

## Progression

Voir le programme complet : [`notes/programme-formation.md`](notes/programme-formation.md).

| Séance | Sujet | Statut |
|---|---|---|
| S1 | Cours 1 : tension, intensité, résistance, loi d'Ohm | En cours |
| S2 | TP 1 : LED clignotante (ESP32 + MicroPython sur Wokwi) | À faire |

Une notion est **validée** seulement quand je sais expliquer mon circuit et mon code avec mes mots, pas seulement quand « ça marche ».

## Ressources officielles

- Wokwi : https://wokwi.com/ et la doc https://docs.wokwi.com/
- Wokwi, guide ESP32 : https://docs.wokwi.com/guides/esp32
- MicroPython ESP32, tutoriel : https://docs.micropython.org/en/latest/esp32/tutorial/
- MicroPython ESP32, référence rapide : https://docs.micropython.org/en/latest/esp32/quickref.html
