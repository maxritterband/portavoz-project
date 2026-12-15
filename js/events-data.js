/**
 * events-data.js
 * ─────────────────────────────────────────────────────────────
 * THE ONE PLACE TO ADD OR EDIT EVENTS.
 * Both /events (the list) and /event?id=... (the detail page) read from here.
 *
 * To add an event: copy an entry below, paste it into the list, and change
 * the values. Each event needs a unique `id` (lowercase, words-joined-by-dashes);
 * its page will be  portavozproject.com/event?id=THAT-ID
 *
 * Fields:
 *   id          unique slug, e.g. 'spring-reading-2027'
 *   title       main heading
 *   subtitle    italic line under the title (optional)
 *   label       small blue line above the title, e.g. 'Reading · May 3, 2027' (optional)
 *   description paragraphs separated by a blank line (\n\n)
 *   startDate   'YYYY-MM-DD'
 *   endDate     'YYYY-MM-DD' (same as startDate for a one-day event)
 *   posterURL   e.g. 'images/my-poster.jpg' — put the image in /images (optional)
 *   ticketLinks [{ label: 'Reserve Tickets', url: 'https://...' }] (optional)
 *   schedule    'Date · Time|What and where||Next date · time|What and where' (optional)
 *   sponsors    'Sponsor One|Sponsor Two' (optional)
 *   artists     [{ name, role, photo, bio }] — shown as "Featured Artists" cards;
 *               leave as [] to hide the section. Separate bio paragraphs with \n\n.
 *   artistsHeading  optional heading for that section (default 'Featured Artists')
 *
 * Events move from "Upcoming" to "Past" automatically after their endDate.
 * ─────────────────────────────────────────────────────────────
 */

const EVENTS = [

  {
    id:          'entre-voces-y-escenas',
    title:       'Theatre, Translation, and Global Exchange: A Multi-Day Learning Laboratory at UVA',
    subtitle:    'A residency with Argentine playwright Rubén Mosquera · with Sol Leone and Milagros Mongia',
    label:       'UVA Residency · April 6–12, 2026',
    description: 'Join us for a multi-day residency with acclaimed Argentine playwright and theatre director Rubén Mosquera, hosted by the Department of Spanish, Italian & Portuguese at the University of Virginia. A leading figure in Argentina\'s independent theatre scene, Mosquera is known for socially engaged works that explore historical memory, civic responsibility, and the role of performance in times of political and cultural change. His theatre blends sharp social critique with innovative dramaturgy, positioning the stage as a space for dialogue, reflection, and collective meaning-making.\n\nStudents are invited to a series of events including an informal conversation with Mosquera and visiting actresses Sol Leone and Milagros Mongia at Casa Bolívar on Wednesday April 8th and a Spanish-language lecture on Theatre as Social Critique in Argentina on Thursday, April 9th.\n\nThe residency will culminate in free public performances of Entre Voces y Escenas, a new play written specifically for this residency, with UVA students working on its English translation. Performances will take place in the Caplin Theater, followed by a bilingual, student-moderated dialogue with the artists.',
    startDate:   '2026-04-06',
    endDate:     '2026-04-12',
    posterURL:   'images/entre-voces-poster.jpg',
    ticketLinks: [
      { label: 'Reserve Tickets — Apr 10 · 7:00 PM', url: 'https://tickets.artsboxoffice.virginia.edu/11024/11025' },
      { label: 'Reserve Tickets — Apr 11 · 2:00 PM', url: 'https://tickets.artsboxoffice.virginia.edu/11024/11026' },
    ],
    schedule:    'Mon Apr 6 · 1–2 PM|Conversaciones y Cafecito with Sol Leone & Milagros Mongia, hosted by Francis Whitfill — NCH 448||Wed Apr 8 · 4 PM|Cultural Conversation with Rubén Mosquera, Sol Leone & Milagros Mongia — Casa Bolívar||Thu Apr 9 · 5–6:30 PM|Lecture: "El Teatro como crítica social en Argentina" with Q&A — Clark Hall 108||Fri Apr 10 · 7–9 PM|World Premiere: "Entre voces y escenas" + Bilingual Q&A — Caplin Theater, Culbreth Hall||Sat Apr 11 · 2–4 PM|Performance: "Entre voces y escenas" + Bilingual Q&A — Caplin Theater, Culbreth Hall',
    sponsors:    'GEO Fellowship|The Jefferson Trust|Dept. of Spanish, Italian & Portuguese|Sigma Delta Pi|Casa Bolívar|The Portavoz Project',
    artists: [
      {
        name:  'Rubén Mosquera',
        role:  'Playwright & Director',
        photo: 'images/ruben-mosquera.jpg',
        bio:   `Rubén Mosquera is a playwright and director, working in the independent theater circuit of Argentina. In addition to authoring stage plays he contributes to set, light and sound design as well as executive production.\n\nEssentially self-taught, he deeply aligns with the ideas of Pedro Asquini and Juan Carlos Gené in their commitment to the relationship between theater, society, and the historical moment in which it develops. He considers theater a tool for social and political transformation.\n\nHis stage productions are austere, working with minimal budgets, yet without reducing high-level scenography or lighting possibilities—achieving this more through audience imagination.\n\nSince 2009, he has written and staged more than twenty plays in Buenos Aires, in what can be described as the "author's theater," creating independent works that uniquely express his citizen-of-the-21st-century-voice.\n\nAs the creator of his own theatrical universe, he applies—in each particular case—principles of architecture, visual arts, dance, music, literature, song, and other forms of expression to bring his vision to life. These disciplines serve as vehicles for what he wishes to express, while always maintaining connections to references grounded in the reality of the contemporary society in which he lives and develops his work.\n\nHe has staged works in several theaters throughout Buenos Aires and greater Argentina. Additionally, he has presented productions of his works and delivered lectures on his views about theater—particularly independent theater in Buenos Aires—at the following U.S. universities: University of Virginia (UVA), James Madison University (JMU) in Harrisonburg, University of Maryland (UMBC), Morgan State University (MSU), and Towson University in Baltimore.\n\nAmong his main works are: "Las putas de San Julián," "La bella en su jaula," "Amor y memoria," "La sutil debilidad del rey," "Moldeada a imagen y semejanza," "La sombra tras la sonrisa," "Antonomía," and "Doña Petra parió en medio de la calle," among others.`
      },
      {
        name:  'Griselda Milagros Mongia',
        role:  'Actress',
        photo: 'images/griselda-milagros-mongia.jpg',
        bio:   `Griselda Milagros Mongia is 25 years old and holds a Bachelor's degree in Dramatic Arts from the University of El Salvador. She has been involved in theater since the age of 13 and has worked under the direction of Rubén Mosquera in plays such as "Amor y memoria," "Antonomía," and "Doña Petra parió en medio de la calle." She participated in the international festival "Brisk," toured northern Argentina and La Paz (Bolivia) with "The Spark," and has been active for years in the independent theater scene as both an actress and assistant director.`
      },
      {
        name:  'Sol Leone Martens',
        role:  'Actress',
        photo: 'images/sol-leone-martens.jpg',
        bio:   `Sol Leone Martens is a 23-year-old actress with a Bachelor's degree in Performing Arts from the Argentine University of Enterprise. With more than five years of experience in theater, she has participated in several productions alongside Rubén Mosquera, including "La guerra de las cuatro batallas," "La bella en su jaula," and "Cartas a ninguna parte." She also took part in a university-level professional production of "La Dama Boba." In addition, she is trained in dance and singing.`
      },
    ],
  },

];
