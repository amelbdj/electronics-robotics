# Programme de formation

Base : **2 séances de 1 h 30 à 2 h 30 par semaine** (3 à 5 h au total).
Chaque séance suit le même rythme :

1. **Rappel** (10 min) : 2 ou 3 questions sur la séance précédente.
2. **Notion** (30 à 45 min) : concept, physique, exemple, composants.
3. **Pratique Wokwi** (30 à 60 min) : expérience, hypothèses, essais.
4. **Vérification** (15 min) : petit exercice, puis mise à jour de la fiche.

On ne passe à la séance suivante que lorsque la précédente est validée. Les durées sont indicatives : si une notion résiste, on prend une séance de plus.

## Phase 1 : Fondamentaux de l'électronique (≈ 4 semaines)
| Séance | Contenu |
|---|---|
| S1 | Tension, intensité, résistance, loi d'Ohm |
| S2 | TP 1 : LED clignotante (premier contact ESP32 + MicroPython) |
| S3 | Puissance électrique, circuit ouvert/fermé, courant continu |
| S4 | Polarité, masse (GND), lecture de schémas simples |
| S5 | Circuits série et parallèle (calculs + vérification Wokwi) |
| S6 | Breadboard : comment elle est câblée à l'intérieur |
| S7 | Boutons, résistances de tirage (pull-up / pull-down) |
| S8 | Condensateurs : charge, décharge, anti-rebond. Bilan phase 1 |

## Phase 2 : Découverte de l'ESP32 (≈ 4 semaines)
| Séance | Contenu |
|---|---|
| S9 | Qu'est-ce qu'un microcontrôleur ? Architecture de l'ESP32 |
| S10 | GPIO : sorties et entrées numériques, broches à éviter |
| S11 | Lire un bouton, interruptions |
| S12 | PWM : faire varier la luminosité d'une LED |
| S13 | ADC : lire un potentiomètre (tension analogique) |
| S14 | Communication série, REPL, `print` pour déboguer |
| S15 | Gestion des erreurs (`try/except`), méthode de débogage |
| S16 | Mini-projet : veilleuse réglable. Bilan phase 2 |

## Phase 3 : Capteurs et communication (≈ 5 semaines)
DHT22 (température/humidité), HC-SR04 (ultrasons), PIR (mouvement), I2C, SPI, UART, écran OLED SSD1306, Wi-Fi et requêtes réseau.
Mini-projet : **station météo connectée**.

## Phase 4 : Actionneurs et mécanique (≈ 4 semaines)
Servomoteurs, moteurs DC, drivers de moteurs, relais, alimentation séparée, batteries, contrôle de mouvement, notions mécaniques.
Mini-projet : **système automatisé** (ex. ventilateur piloté par la température).

## Phase 5 : Robotique (≈ 4 semaines)
Logique de déplacement, détection et évitement d'obstacles, prise de décision, boucle de contrôle et retour capteur.
Mini-projet : **robot évitant les obstacles** (simulé, puis réel si achat de matériel).

## Phase 6 : Projets personnels (rythme libre)
Détecteur de présence, robot mobile programmable, bras robotisé.

> Avant chaque phase, je vérifie dans la doc Wokwi que les composants sont bien simulés.
> Les langages Arduino C++, C et ESP-IDF seront présentés plus tard, à titre de comparaison, sans changer de langage principal sans ton accord.
