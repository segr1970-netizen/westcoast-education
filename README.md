# WestCoast Education – Proof of Concept

Responsiv webbapplikation byggd med HTML5, CSS3 och Vanilla JavaScript för WestCoast Education.

## Funktionalitet

- **Steg 1 (Proof of Concept):**
  - Översikt över WestCoast Educations utbildningsformer (Klassrum, Distans, On-Demand).
  - Listning av populära och aktuella kurser samt filtrering av samtliga kurser.
  - Detaljsida per kurs med kurstitel, kursnummer, antal dagar, format, bild och startdatum.
  - Kontoregistrering/inloggning samt kursbokning med kundnamn, faktureringsadress, e-postadress och mobilnummer.
- **Steg 2 (Administrationsverktyg):**
  - Formulär för att lägga till nya kurser (kurstitel, kursnummer, antal dagar och kostnad).
  - Översikt över bokade kunder per kurs.

## Struktur

- `index.html` – Startsida
- `pages/course-details.html` – Kursdetaljer
- `pages/booking.html` – Inloggning/registrering och bokning
- `pages/admin.html` – Administrationsverktyg
- `data/courses.js` – Grunddata i JavaScript-arrayer
- `js/` – Uppdelad JavaScript-logik enligt DRY, KISS och Clean Code
- `css/styles.css` – Responsiv styling (mobile-first)

## Kända begränsningar (Proof of Concept)

- Data lagras i `localStorage` – ingen server. Lösenord sparas i klartext och
  administrationssidan saknar inloggning. **Får inte användas i produktion.**
- All användarinmatning escapas (`escapeHtml`) innan den renderas.
