const STORAGE_KEYS = {
  courses: 'wce_courses',
  bookings: 'wce_bookings',
  users: 'wce_users',
  currentUser: 'wce_current_user',
};

const readStorage = (key, fallbackValue) => {
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      console.warn(`Skadad data i localStorage (${key}) – återställer.`, error);
    }
  }
  localStorage.setItem(key, JSON.stringify(fallbackValue));
  return structuredClone(fallbackValue);
};

const writeStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const getCourses = () => readStorage(STORAGE_KEYS.courses, initialCourses);

const saveCourses = (courses) => writeStorage(STORAGE_KEYS.courses, courses);

const getCourseById = (id) => {
  const numericId = Number(id);
  return getCourses().find((course) => course.id === numericId) || null;
};

const courseNumberExists = (courseNumber) =>
  getCourses().some(
    (c) => c.courseNumber.toLowerCase() === String(courseNumber).trim().toLowerCase(),
  );

const addCourse = (courseData) => {
  const courses = getCourses();
  const nextId =
    courses.length > 0 ? Math.max(...courses.map((c) => c.id)) + 1 : 1;

  const newCourse = {
    id: nextId,
    courseNumber: courseData.courseNumber,
    title: courseData.title,
    days: Number(courseData.days),
    price: Number(courseData.price),
    startDate: courseData.startDate || '2027-05-03',
    formats: ['Klassrum', 'Distans'],
    category: 'Klassrum & Distans',
    // Populär-flaggan styrs av admin-formuläret, inte hårdkodad
    popular: Boolean(courseData.popular),
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    description:
      'Nyutvecklad teknisk kurs inom IT och systemutveckling hos WestCoast Education.',
  };

  courses.push(newCourse);
  saveCourses(courses);
  return newCourse;
};

const getBookings = () => readStorage(STORAGE_KEYS.bookings, initialBookings);

const addBooking = (bookingData) => {
  const bookings = getBookings();
  const newBooking = {
    id: Date.now(),
    ...bookingData,
    courseId: Number(bookingData.courseId),
  };
  bookings.push(newBooking);
  writeStorage(STORAGE_KEYS.bookings, bookings);
  return newBooking;
};

const hasBooking = (courseId, format, email) =>
  getBookings().some(
    (b) =>
      b.courseId === Number(courseId) &&
      b.format === format &&
      String(b.email).toLowerCase() === String(email).toLowerCase(),
  );

const getBookingsByCourseId = (courseId) => {
  const numericId = Number(courseId);
  return getBookings().filter((booking) => booking.courseId === numericId);
};

const getUsers = () => readStorage(STORAGE_KEYS.users, []);

const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
    return null;
  }
};

const setCurrentUser = (user) => {
  // Lagra aldrig lösenordet i sessionen
  localStorage.setItem(
    STORAGE_KEYS.currentUser,
    JSON.stringify({ name: user.name, email: user.email }),
  );
};

const logoutUser = () => {
  localStorage.removeItem(STORAGE_KEYS.currentUser);
};
