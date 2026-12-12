const setBookingFormEnabled = (isEnabled) => {
  const form = document.querySelector('#booking-form');
  const lockNote = document.querySelector('#booking-lock-note');
  const elements = form.querySelectorAll('input, select, button');

  elements.forEach((el) => {
    el.disabled = !isEnabled;
  });

  lockNote.textContent = isEnabled
    ? 'Fyll i dina uppgifter nedan för att slutföra bokningen.'
    : 'Logga in eller skapa ett konto för att aktivera bokningsformuläret.';
};

const syncAuthUI = () => {
  const user = getCurrentUser();
  const authForm = document.querySelector('#auth-form');
  const loggedInBox = document.querySelector('#logged-in-box');
  const activeName = document.querySelector('#active-user-name');
  const activeEmail = document.querySelector('#active-user-email');

  if (user) {
    authForm.classList.add('hidden');
    loggedInBox.classList.remove('hidden');
    activeName.textContent = user.name;
    activeEmail.textContent = user.email;

    document.querySelector('#customer-name').value = user.name;
    document.querySelector('#customer-email').value = user.email;
    setBookingFormEnabled(true);
  } else {
    authForm.classList.remove('hidden');
    loggedInBox.classList.add('hidden');
    setBookingFormEnabled(false);
  }
};

const renderCourseSummary = (course, preselectedFormat) => {
  const banner = document.querySelector('#selected-course-summary');

  if (!course) {
    banner.innerHTML = '<h1>Ingen kurs vald</h1><p>Välj en kurs från startsidan.</p>';
    return;
  }

  banner.innerHTML = `
    <span class="course-meta">${course.courseNumber} • ${course.days} dagar • Start: ${course.startDate}</span>
    <h1>Bokning: ${course.title}</h1>
    <p>Kostnad: <strong>${formatPrice(course.price)}</strong></p>
  `;

  const formatSelect = document.querySelector('#booking-format');
  formatSelect.innerHTML = course.formats
    .map((f) => `<option value="${f}">${f}</option>`)
    .join('');

  if (preselectedFormat && course.formats.includes(preselectedFormat)) {
    formatSelect.value = preselectedFormat;
  }
};

const initBookingPage = () => {
  const courseId = getQueryParam('courseId');
  const preselectedFormat = getQueryParam('format');
  const course = getCourseById(courseId);

  renderCourseSummary(course, preselectedFormat);
  syncAuthUI();

  const authMode = document.querySelector('#auth-mode');
  const authNameGroup = document.querySelector('#auth-name-group');
  const authForm = document.querySelector('#auth-form');
  const authFeedback = document.querySelector('#auth-feedback');
  const logoutBtn = document.querySelector('#logout-btn');
  const bookingForm = document.querySelector('#booking-form');
  const bookingFeedback = document.querySelector('#booking-feedback');

  authMode.addEventListener('change', () => {
    const isRegister = authMode.value === 'register';
    authNameGroup.classList.toggle('hidden', !isRegister);
  });

  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const mode = authMode.value;
    const name = document.querySelector('#auth-name').value.trim();
    const email = document.querySelector('#auth-email').value.trim().toLowerCase();
    const password = document.querySelector('#auth-password').value.trim();
    const users = getUsers();

    if (mode === 'register') {
      if (!name) {
        authFeedback.textContent = 'Ange ditt namn för att skapa ett konto.';
        return;
      }
      const existing = users.find((u) => u.email === email);
      if (existing) {
        authFeedback.textContent = 'Kontot finns redan. Välj "Logga in" istället.';
        return;
      }
      const newUser = { name, email, password };
      users.push(newUser);
      writeStorage(STORAGE_KEYS.users, users);
      setCurrentUser(newUser);
      authFeedback.textContent = '';
      syncAuthUI();
      return;
    }

    const matchedUser = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (!matchedUser) {
      authFeedback.textContent = 'Fel e-postadress eller lösenord.';
      return;
    }

    setCurrentUser(matchedUser);
    authFeedback.textContent = '';
    syncAuthUI();
  });

  logoutBtn.addEventListener('click', () => {
    logoutUser();
    syncAuthUI();
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!course) {
      bookingFeedback.textContent = 'Välj en giltig kurs innan du bokar.';
      return;
    }

    const booking = {
      courseId: course.id,
      format: document.querySelector('#booking-format').value,
      customerName: document.querySelector('#customer-name').value.trim(),
      billingAddress: document.querySelector('#billing-address').value.trim(),
      email: document.querySelector('#customer-email').value.trim(),
      mobile: document.querySelector('#customer-mobile').value.trim(),
    };

    addBooking(booking);
    bookingFeedback.textContent = `Tack ${booking.customerName}! Din bokning på "${course.title}" (${booking.format}) är registrerad.`;
    bookingForm.reset();
    syncAuthUI();
  });
};

document.addEventListener('DOMContentLoaded', initBookingPage);
