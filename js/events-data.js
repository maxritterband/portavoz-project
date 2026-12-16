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
 *   organizedBy line shown at the very bottom, e.g. 'Residency organized by …' (optional)
 *   contact     email shown in the sidebar "Event Details" card (optional)
 *   location    shown in the sidebar "Event Details" card (optional)
 *   subEvents   for residencies with several events: a list of
 *               { id, kicker, scheduleDate, title, subtitle, date, time, location,
 *                 format, note, posterURL, description, links:[{label,url}] }
 *               Each becomes a card with its own flyer. If `schedule` is empty,
 *               the Schedule of Events is built from these automatically.
 *
 * Events move from "Upcoming" to "Past" automatically after their endDate.
 * ─────────────────────────────────────────────────────────────
 */

const EVENTS = [

  {
    id:          'tiny-fictions-vast-worlds',
    title:       'Tiny Fictions, Vast Worlds: Ana María Shua at UVA',
    subtitle:    'A residency with Argentine writer Ana María Shua · 2027 Rea Visiting Writer & 2027 Gerszten Family Visiting Professor',
    label:       'UVA Residency · March 15–19, 2027',
    location:    'University of Virginia, Charlottesville',
    description: `Join us at the University of Virginia from March 15–19, 2027, for <em>Tiny Fictions, Vast Worlds</em>, a literary residency featuring acclaimed Argentine writer Ana María Shua, internationally renowned for her mastery of microfiction. Through public readings, conversations, creative writing workshops and classroom encounters, Shua will explore the extraordinary imaginative possibilities of literature, from the mysteries of the human body and the complexities of desire to questions of cultural identity, memory and belonging. Explore the events and accompanying materials below.\n\nThe residency culminates on Thursday, March 18 with a bilingual literary reading and conversation in Newcomb Hall's Commonwealth Room, with English translations read by Erica Cobb and Kylie Holzman. Free and open to the public.\n\nFor further information, contact <a href="mailto:Kika@portavozproject.com">Kika@portavozproject.com</a>.`,
    contact:     'Kika@portavozproject.com',
    startDate:   '2027-03-15',
    endDate:     '2027-03-19',
    posterURL:   'images/shua-tiny-fictions-poster.jpg',
    ticketLinks: [
      { label: 'Reserve a Spot — Writing Workshop, Mar 17', url: 'https://forms.cloud.microsoft/r/XtL5nXYyJ2' },
    ],
    // Schedule is built automatically from subEvents below
    schedule:    '',
    subEventsHeading: 'Residency Events',
    subEventsIntro:   'Five encounters with Ana María Shua across the week. Click any flyer to view it full size.',
    subEvents: [
      {
        id:           'anatomias-del-caos',
        kicker:       'Mon · March 15',
        scheduleDate: 'Mon Mar 15 · 4:30 PM',
        title:        'Anatomías del caos',
        subtitle:     'Literature, Medicine & the Human Body',
        date:         'Monday, March 15, 2027',
        time:         '4:30 PM',
        location:     'Wilson Hall 402',
        format:       'Public reading & conversation in Spanish',
        posterURL:    'images/shua-anatomias-del-caos-poster.jpg',
        description:  'Shua explores her own fascination with the human body and literature’s enduring preoccupation with illness and medicine. Drawing on her work and the wider literary tradition, she considers how humor, fantasy and the absurd allow us to imagine the body’s vulnerabilities, transformations and mysteries, opening up unexpected ways of understanding embodied existence.',
      },
      {
        id:           'jewish-worlds-latin-american-stories',
        kicker:       'Tue · March 16',
        scheduleDate: 'Tue Mar 16 · 1–2:30 PM',
        title:        'Jewish Worlds, Latin American Stories',
        subtitle:     'Literature, Memory & Identity',
        date:         'Tuesday, March 16, 2027',
        time:         '1:00–2:30 PM',
        location:     'Gibson Hall 341',
        format:       'Reading, conversation & luncheon in English',
        note:         'In collaboration with Jewish Studies and the Dept. of Spanish, Italian & Portuguese.',
        posterURL:    'images/shua-jewish-worlds-poster.jpg',
        description:  'Drawing on <em>Daughter</em> and selected microfictions from <em>Botánica del caos</em>, Shua will be invited to discuss Jewish identity in Argentina and Latin America, diaspora, family, cultural memory and belonging. The conversation may explore Jewish humor and the freedom fiction offers to reinvent inherited biblical stories, legends and religious traditions.',
      },
      {
        id:           'anatomies-of-desire',
        kicker:       'Wed · March 17',
        scheduleDate: 'Wed Mar 17 · 2–3 PM',
        title:        'Anatomies of Desire',
        subtitle:     'The Body, Sexuality & the Literary Imagination',
        date:         'Wednesday, March 17, 2027',
        time:         '2:00–3:00 PM',
        location:     'Latinx Student Center',
        format:       'Reading & conversation in English',
        note:         'In collaboration with SPTR 2500: Sinners, Saints, & Sex and Women, Gender & Sexuality.',
        posterURL:    'images/shua-anatomies-of-desire-poster.jpg',
        description:  'Through selected microfictions, the encounter will explore how literature enables us to imagine, experience and question love, desire, the body, sin and the sacred. Humor, fantasy and the absurd offer ways of exploring sexuality and embodiment. Students will participate through their own readings, observations and questions.',
      },
      {
        id:           'el-arte-de-la-microficcion',
        kicker:       'Wed · March 17 · Workshop',
        scheduleDate: 'Wed Mar 17 · 4–6 PM',
        title:        'El arte de la microficción',
        subtitle:     'The Art of Microfiction: Small Stories, Infinite Possibilities · Pequeñas historias, infinitas posibilidades',
        date:         'Wednesday, March 17, 2027',
        time:         '4:00–6:00 PM',
        location:     'Latinx Student Center',
        format:       'Creative writing workshop in Spanish',
        note:         'In collaboration with Sigma Delta Pi and Casa Bolívar. Space is limited — please reserve your spot.',
        posterURL:    'images/shua-microficcion-workshop-poster.jpg',
        description:  'A participatory workshop on the imaginative possibilities of microfiction. Through examples and brief writing experiments, participants will explore compression, surprise, unexpected perspectives and the transformation of everyday reality.',
        links: [
          { label: '¡Reserva tu plaza! · Reserve a Spot', url: 'https://forms.cloud.microsoft/r/XtL5nXYyJ2' },
        ],
      },
      {
        id:           'tiny-fictions-rea-reading',
        kicker:       'Thu · March 18 · Rea Visiting Writer Reading',
        scheduleDate: 'Thu Mar 18 · 6:30 PM',
        title:        'Tiny Fictions, Vast Worlds',
        subtitle:     'Humor, Fantasy & the Literary Imagination',
        date:         'Thursday, March 18, 2027',
        time:         '6:30 PM',
        location:     'Newcomb Hall — Commonwealth Room',
        format:       'Bilingual literary reading & conversation',
        note:         'Free and open to the public.',
        posterURL:    'images/shua-rea-reading-poster.jpg',
        description:  'Join acclaimed Argentine writer Ana María Shua for an evening exploring the vast imaginative possibilities of tiny literary forms. Moving between the familiar and the fantastic, the humorous and the unsettling, Shua’s fiction transforms everyday realities, reinvents inherited stories, and invites readers into unexpected literary worlds.\n\nShua will read selections from her work in Spanish, accompanied by English translations read by Erica Cobb and Kylie Holzman. The evening will include a conversation about literary creation, imagination and translation, followed by audience questions.',
      },
    ],
    sponsors:    'Rea Visiting Writer Series|Gerszten Family Visiting Professorship|Dept. of Spanish, Italian & Portuguese|UVA College of Arts & Sciences|Creative Writing|Jewish Studies|Women, Gender & Sexuality|Sigma Delta Pi|Casa Bolívar|The Portavoz Project',
    organizedBy: 'Residency organized by Erica Cobb',
    artists: [],
  },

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
