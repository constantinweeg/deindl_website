# Gieseker Redesign — gieseker.de

Modernes, responsives Redesign der Website der Deindl GmbH & Co. KG
(Geflügelfarm/Geflügelvertrieb Gieseker, Rietberg). Statisches HTML/CSS mit
Vanilla-JavaScript — kein Build-Schritt nötig. Layout angelehnt an
gefluegelhofgentz.de: Vollbild-Hero mit zentrierten Versalien, ruhige
Versalien-Navigation, alternierende Bild-Text-Sektionen, Outline-Buttons.

## Lokal ansehen

```bash
python3 serve.py
# → http://127.0.0.1:8347
```

## Struktur

```
index.html            Startseite (Vollbild-Hero, USPs, Sortiment, Finder-Teaser)
gefluegel.html        Unser Geflügel — 30 Tiere mit Leistungsdaten, filterbar
gefluegelfinder.html  Geflügelfinder — Rassenempfehlung per Schieberegler
zubehoer.html         Zubehör — Tabs: Tränken, Tröge, Vitamine, Hygiene, Sonstiges
ueber-uns.html        Über uns — Geschichte, Zeitstrahl, Werte
service.html          Service & Downloads (alle PDFs des Originals)
kontakt.html          Kontakt & Anfahrt (Rietberg + Vohburg)
impressum.html        Impressum inkl. Bildnachweise
datenschutz.html      Datenschutzerklärung
disclaimer.html       Haftungsausschluss
assets/css/           Stylesheet (Erdtöne, Wiesengrün, Ocker; Oswald/Fraunces)
assets/js/main.js     Navigation, Filter, Tabs, Scroll-Reveal
assets/js/finder.js   Geflügelfinder: Rassendaten + Empfehlungslogik
assets/img/ge/        Original-Tierbilder von gieseker.de
assets/img/zubehoer/  Original-Produktbilder
assets/img/stock/     Zusatzfotos — ausschließlich CC0/Public Domain
downloads/            Original-PDFs von gieseker.de
serve.py              Kleiner lokaler Dev-Server (Port 8347)
```

## Geflügelfinder

Drei Schieberegler (Legeleistung in Eiern/Jahr, Endgewicht in kg,
Futterbedarf in g/Tag) werden gegen eine Datentabelle aller 17 Hennenrassen
gescort (gewichtete, normierte Distanz; Legeleistung 45 %, Futter 30 %,
Gewicht 25 %). Die Top 3 werden als Karten mit Übereinstimmungsgrad
angezeigt. Datenbasis: Aufzuchtdaten von gieseker.de plus Richtwerte aus
huehner-hof.com, huehner-ratgeber.de und hausgarten.net.

## Bilder & Lizenzen

Tier- und Produktbilder stammen von der Original-Website. Alle ergänzenden
Stock-Fotos sind kostenfrei und lizenzfrei (CC0 bzw. Public Domain, Quellen:
Wikimedia Commons, Openverse/WordPress Photos, USDA); Details im Impressum.
