# Wer bleibt länger? 🏆

Ein zweimal Multi-Touch-Challenge-Spiel für zwo Leit uf EREM Handy!

## Des is des Spiel

Zwoo Spieler drücken gleichzeitig uf ere Smartphone-Bildschärm.
Wer als es loslaet, verliert d'Runde!

**Regle:**
1. Drück uf *"Los!"* zum starte
2. Beide Spieler drücken uf ire Farbe (Blau / Rot)
3. Wer als es loslaet — verliert!
4. 5 Ründe pro Satz → Wer gewinnt?

## Installatie

### Lokale Test
Einfach `index.html` im Browser ufache (am beschte mit Mobilmodus).

### GitHub Pages

1. **Repo erstellen**
   - Geh zu [github.com/new](https://github.com/new)
   - Gieb em Repo de Name `wer-bleibt-laenger` (oder so)
   - Public oder Private, wies dir passt
   - "Create repository with README" anhake

2. **Code pushen**
   ```bash
   cd /pfad/zu/bleib_laenger
   git init
   git add .
   git commit -m "Initial commit: Wer bleibt länger?"
   git branch -M main
   git remote add origin https://github.com/DEIN-NAME/wer-bleibt-laenger.git
   git push -u origin main
   ```

3. **GitHub Pages aktiviere**
   - Im Repo uf *"Settings"* gange
   - Links uf *"Pages"* klikke
   - Bei *"Source"* → **"Deploy from a branch"** wählte
   - Branch: **main** / **master**, Ordner: **/ (root)**
   - Druf klikke → GitHub Pages is aktiv! 🎉

4. **Link bekomme**
   - Nach ca. 1-2 Minute: `https://DEIN-NAME.github.io/wer-bleibt-laenger/`
   - Link mit dines Spieler verschickä und los! 🤜🤛

## Tech-Stack

- **HTML5** — Struktur
- **CSS3** — Mobile-first Design, Touch-Feedback, Animatione
- **Vanilla JS (ES5)** — Multi-Touch, Timer, Game-Loop
- **Kei Frameworks!** — Nur reiner Code

## Features

| Feature | Detail |
|---------|--------|
| Multi-Touch | Zwei simultani Touch-events |
| Haptics | Vibration auf Untertützigäte Gerete |
| Timer | Echtzeit-Timer mit 0.1s Präzision |
| Score | 5-Runde-Sistem mit Gesamtwertig |
| Responsive | Passt sichjedem Handy-Format a |
| Desktop-Test | Maus-Events für Testing |
| Countdown | "3, 2, 1, LOS!" mit Animation |

## Design

- **Spieler 1** → Blaue Farbwelt (#4A90D9)
- **Spieler 2** → Rotti Farbwelt (#D94A4A)
- Split-Screen: Oben / Unte
- Dynamischi Ripple-Animation beim Drüek
| Gewinner-Flash-Effekt

## Lizenz

Public Domain — Macht damitch was ihr wott! 😄
