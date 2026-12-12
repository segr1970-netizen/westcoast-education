const initialCourses = [
  {
    id: 1,
    courseNumber: 'WCE-101',
    title: 'Modern JavaScript & DOM',
    days: 5,
    price: 12900,
    startDate: '2027-02-08',
    formats: ['Klassrum', 'Distans'],
    category: 'Klassrum & Distans',
    popular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
    description:
      'Praktisk utbildning i modern JavaScript, array-metoder, händelsehantering och dynamisk DOM-manipulation.',
  },
  {
    id: 2,
    courseNumber: 'WCE-102',
    title: 'Responsiv Webbutveckling med HTML & CSS',
    days: 4,
    price: 10500,
    startDate: '2027-02-22',
    formats: ['Klassrum', 'Distans'],
    category: 'Klassrum & Distans',
    popular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800',
    description:
      'Bygg moderna, tillgängliga och responsiva webbplatser med CSS Grid, Flexbox och mobile-first-arkitektur.',
  },
  {
    id: 3,
    courseNumber: 'WCE-205',
    title: 'Systemutveckling & Molnarkitektur',
    days: 6,
    price: 16900,
    startDate: '2027-03-08',
    formats: ['Distans'],
    category: 'Klassrum & Distans',
    popular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    description:
      'Fördjupning i skalbara webbapplikationer, API-design och modern systemarkitektur.',
  },
  {
    id: 4,
    courseNumber: 'WCE-310',
    title: 'Mobilapplikationer för iOS & Android',
    days: 5,
    price: 14900,
    startDate: '2027-03-22',
    formats: ['Klassrum'],
    category: 'On-Demand & Klassrum',
    popular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    description:
      'Utveckla användarvänliga mobila lösningar från prototyp till färdig produkt.',
  },
  {
    id: 5,
    courseNumber: 'WCE-402',
    title: 'Fullstack Webbutveckling & API-integration',
    days: 5,
    price: 15400,
    startDate: '2027-04-05',
    formats: ['Klassrum', 'Distans'],
    category: 'Klassrum & Distans',
    popular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    description:
      'Koppla samman moderna frontend-gränssnitt med REST-API:er, datastrukturer och asynkron JavaScript.',
  },
  {
    id: 6,
    courseNumber: 'WCE-501',
    title: 'On-Demand: Agil Systemutveckling & Git',
    days: 3,
    price: 7900,
    startDate: '2027-04-19',
    formats: ['Distans'],
    category: 'On-Demand & Klassrum',
    popular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    description:
      'Effektivt arbetsflöde med Git, versionshantering, kodkvalitet och moderna utvecklingsmetoder.',
  },
];

const initialBookings = [
  {
    id: 1001,
    courseId: 1,
    format: 'Klassrum',
    customerName: 'Anna Lindqvist',
    billingAddress: 'Storgatan 12, 411 24 Göteborg',
    email: 'anna.lindqvist@example.se',
    mobile: '070-123 45 67',
  },
];
