---
title: 'Export der Leistungsprüfung für BeeBreed'
description: 'Königinnenzucht mit b.tree: ein Zuchtmodus mit den BeeBreed-Bewertungen, Ernteabschnitte und ein CSV-Export der Leistungsprüfung pro Königin für den BeeBreed-Datenimport.'
layout: '../../../layouts/IndexLayout.astro'
faq: true
lang: 'de'
---

Züchterinnen und Züchter, die ihre Königinnen in [BeeBreed](https://beebreed.eu) prüfen, tragen einmal im Jahr die Werte der Leistungsprüfung jeder Königin ein: Honigertrag, Sanftmut, Wabensitz, Schwarmneigung, Frühjahrsentwicklung und Volksstärke. Diese Werte stehen schon in den Kontrollen und Ernten der Stockkarte. Sie in BeeBreed noch einmal abzutippen kostet Zeit und führt zu Fehlern.

Mit dem Zuchtmodus sammelt b.tree diese Werte pro Königin und Prüfjahr und erstellt eine CSV-Datei für den BeeBreed-Datenimport.

## So funktioniert es

- **Zuchtmodus:** Ein Admin der Imkerei wählt BeeBreed in den [Einstellungen des Zuchtmodus](https://app.btree.at/setting/breeding). Alle Mitglieder sehen dann die fünf Zuchtbewertungen im Kontrollformular: Sanftmut, Wabensitz, Schwarm, Volksstärke und Frühjahrsentwicklung. Die Bewertungsskala geht von 1 (schlechteste) bis 4 (beste). Die eigenen Feldeinstellungen der Mitglieder gelten wieder, wenn der Modus aus ist.
- **Königinnen-Code:** Der Name der Königin ist der BeeBreed-Königinnen-Code, zum Beispiel `DE-44-101-1-2025` (Land, Landesverband, Züchter, Nummer, Geburtsjahr). Das Königinnen-Formular zeigt eine Warnung, wenn ein Name ein anderes Format hat.
- **Ernteabschnitte:** Jede Ernteart kommt in einen Ernteabschnitt: Frühtracht (`TEIL1`), Sommertracht (`TEIL2`), Spättracht (`TEIL3`) oder Vorrat (`VORRAT`). Die Menge zählt als kg. `GESAMT` ist die Summe der vier Abschnitte.
- **Werte pro Königin:** Die [Seite Leistungsprüfung](https://app.btree.at/performance-test) zeigt die Königinnen eines Jahrgangs, die im Prüfjahr in einem Volk waren. Ohne Auswahl sind das die Königinnen in ihrem ersten Prüfjahr (geboren im Jahr vor dem Prüfjahr). Im Feld „Jahrgang“ kannst du das zweite Prüfjahr oder alle Jahrgänge wählen. Ein Suchfeld filtert nach Königin, Volk und Stand. Eine Kontrolle oder Ernte zählt für die Königin, die an diesem Tag im Volk war, auch wenn die Königin das Volk gewechselt hat. Nur erledigte Kontrollen und Ernten zählen. Die Bewertungen sind der Mittelwert des Jahres. Beim Schwarm zählt der niedrigste Wert, weil 1 der schlechteste Wert ist.
- **Vorschau mit Warnungen:** Jede Zeile zeigt eine kurze Warnung, wenn der Name kein Königinnen-Code ist, wenn die Königin in einem späteren Prüfjahr ist, wenn die Königin keine Bewertungen hat, wenn eine Bewertung über 4 liegt, wenn die Königin nicht das ganze Jahr in einem Volk war oder wenn eine Ernteart keinen Abschnitt hat. Der ganze Text erscheint, wenn du mit der Maus darauf zeigst.
- **CSV für BeeBreed:** Wähle die Königinnen aus und lade die CSV-Datei herunter. Lade die Datei in BeeBreed hoch. Die Datei enthält nur die Spalten mit Daten.

## Aktuelle Grenzen

Die BeeBreed-Unterstützung ist vorerst einfach. Sie deckt die Jahreswerte eines Prüfjahres ab und nicht mehr:

- **Königinnen müssen in BeeBreed angelegt sein:** Die Datei ändert nur Königinnen, die schon in BeeBreed sind. Lege jede Königin mit Abstammung und Paarung vor dem Hochladen in BeeBreed an. b.tree schickt keine Abstammung, keine Paarungsart und keine Standnummer.
- **Leere Werte löschen:** BeeBreed löscht einen gespeicherten Wert, wenn die Zelle in der Datei leer ist. Die Vorschau warnt, wenn eine Spalte nur für einige der ausgewählten Königinnen Werte hat, damit du die anderen Königinnen aus der Datei nehmen kannst.
- **Weitere Prüfjahre:** Königinnen in einem späteren Prüfjahr erscheinen mit dem Jahrgang des zweiten Prüfjahres oder mit allen Jahrgängen. Sie sind für die Datei nicht ausgewählt. BeeBreed nimmt weitere Prüfjahre nur mit der höchsten Expertenstufe an.
- **Vorrat ist eine Schätzung, ohne Futterabzug:** Trage den Honigvorrat, der nach der letzten Ernte im Volk bleibt, als Ernte mit einer Ernteart im Abschnitt Vorrat ein, als geschätzte Menge in kg. `GESAMT` enthält den Vorrat, damit ein Volk, dem du mehr Honig lässt, nicht schlechter abschneidet als ein Volk, das du ganz aberntest. b.tree zieht kein Futter ab. Ziehe das Futter der Prüfzeit selbst ab.
- **Kein Stockkartenimport:** b.tree exportiert keine einzelnen Durchsichten, keine Varroa-Zählungen und keine Winterfestigkeit.
- **Keine anderen Zuchtsysteme:** Nur BeeBreed wird unterstützt. BeeData von Biene Österreich nicht.

Sag uns, was du als Nächstes brauchst. Wir planen die nächsten Schritte mit dem Feedback von Züchterinnen und Züchtern.

## Screenshots

Der Zuchtmodus mit den BeeBreed-Regeln und den Ernteabschnitten:

<div class="shots">

![Einstellungen des Zuchtmodus mit BeeBreed und den Erntearten in den Ernteabschnitten](../../../images/features/breeding-setting-de-desktop.png)

</div>

Die Leistungsprüfung eines Prüfjahres: Honigertrag pro Abschnitt und die mittleren Bewertungen jeder Königin. Die Königin ohne gültigen Königinnen-Code ist für die Datei nicht ausgewählt:

<div class="shots">

![Tabelle der Leistungsprüfung mit Königinnen, Ernteabschnitten und Zuchtbewertungen](../../../images/features/performance-test-de-desktop.png)

</div>

## Dokumentation

- [BeeBreed](https://beebreed.eu): Zuchtwertschätzung und Datenimport
- [Alle Funktionen](/de/features/)

## Häufige Fragen

### Lädt b.tree die Daten zu BeeBreed hoch?

Nein. b.tree erstellt die CSV-Datei, und du lädst sie in BeeBreed hoch. BeeBreed hat noch keine API.

### Kann ich Werte korrigieren und die Datei noch einmal hochladen?

Ja. BeeBreed überschreibt die Werte der Königin und des Prüfjahres. Ein zweites Hochladen erstellt keine doppelten Einträge.

### Welche Königinnen sind im Export?

Die Königinnen des gewählten Jahrgangs, die im Prüfjahr in einem Volk waren. Ohne Auswahl zeigt die Liste die Königinnen in ihrem ersten Prüfjahr. Königinnen in einem späteren Prüfjahr erscheinen mit dem Jahrgang des zweiten Prüfjahres oder mit allen Jahrgängen. Sie haben einen Hinweis und sind für die Datei nicht ausgewählt. Wähle sie nur aus, wenn sie in einer weiteren Leistungsprüfung sind. Königinnen, deren Name kein gültiger Königinnen-Code ist, stehen in der Vorschau, sind aber für die Datei nicht ausgewählt.

### Kann ich in derselben Imkerei auch Königinnen außerhalb des Zuchtprogramms führen?

Ja. Die Warnung im Königinnen-Formular blockiert das Speichern nicht. Wähle diese Königinnen für die Datei nicht aus.

### Brauche ich Premium für den Zuchtmodus?

Nein. Der Zuchtmodus und der Export der Leistungsprüfung sind im kostenlosen Basic-Tarif enthalten. Basic ist auf 5 Völker und 2 Stände begrenzt. Siehe [Preis](/de/price/).
