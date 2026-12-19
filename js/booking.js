const MIN_PASSWORD_LENGTH = 4;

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

    const nameInput = document.querySelector('#customer-name');
    const emailInput = document.querySelector('#customer-email');
    nameInput.value = user.name;
    emailInput.value = user.email;
    setBookingFormEnabled(true);
    // Bokningen måste höra till den inloggade användaren
    nameInput.readOnly = true;
    emailInput.readOnly = true;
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
    <span class="course-meta">${escapeHtml(course.courseNumber)} • ${escapeHtml(course.days)} dagar • Start: ${escapeHtml(course.startDate)}</span>
    <h1>Bokning: ${escapeHtml(course.title)}</h1>
    <p>Kostnad: <strong>${formatPrice(course.price)}</strong></p>
  `;

  const formatSelect = document.querySelector('#booking-format');
  formatSelect.innerHTML = createOptionsHtml(course.formats);

  if (preselectedFormat && course.formats.includes(preselectedFormat)) {
    formatSelect.value = preselectedFormat;
  }
};

const clearCustomerFields = () => {
  const nameInput = document.querySelector('#customer-name');
  const emailInput = document.querySelector('#customer-email');

  nameInput.value = '';
  emailInput.value = '';
  nameInput.readOnly = false;
  emailInput.readOnly = false;
  document.querySelector('#customer-mobile').value = '';
  document.querySelector('#billing-address').value = '';
};

const initAuthModeToggle = ({ authMode, authNameGroup, authNameInput }) => {
  const syncAuthMode = () => {
    const isRegister = authMode.value === 'register';
    authNameGroup.classList.toggle('hidden', !isRegister);
    // Kräv namn bara i registreringsläge – annars blockeras inloggning
    authNameInput.required = isRegister;
  };

  authMode.addEventListener('change', syncAuthMode);
  syncAuthMode();
};

const initAuthForm = ({
  authMode,
  authForm,
  authFeedback,
  authNameInput,
  authEmailInput,
  authPasswordInput,
}) => {
  authForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const mode = authMode.value;
    const name = authNameInput.value.trim();
    const email = authEmailInput.value.trim().toLowerCase();
    const password = authPasswordInput.value.trim();
    const users = getUsers();

    if (mode === 'register') {
      if (!name) {
        authFeedback.textContent = 'Ange ditt namn för att skapa ett konto.';
        return;
      }
      if (password.length < MIN_PASSWORD_LENGTH) {
        authFeedback.textContent = `Lösenordet måste vara minst ${MIN_PASSWORD_LENGTH} tecken.`;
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
};

const initLogoutHandler = (logoutBtn) => {
  logoutBtn.addEventListener('click', () => {
    logoutUser();
    // Rensa personuppgifter så nästa användare inte ser dem
    clearCustomerFields();
    syncAuthUI();
  });
};

const initBookingForm = ({
  bookingForm,
  bookingFeedback,
  course,
  formatSelect,
  customerNameInput,
  billingAddressInput,
  customerEmailInput,
  customerMobileInput,
}) => {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!course) {
      bookingFeedback.textContent = 'Välj en giltig kurs innan du bokar.';
      return;
    }

    const booking = {
      courseId: course.id,
      format: formatSelect.value,
      customerName: customerNameInput.value.trim(),
      billingAddress: billingAddressInput.value.trim(),
      email: customerEmailInput.value.trim(),
      mobile: customerMobileInput.value.trim(),
    };

    if (hasBooking(course.id, booking.format, booking.email)) {
      bookingFeedback.textContent = `Du har redan en bokning på "${course.title}" (${booking.format}).`;
      return;
    }

    addBooking(booking);
    // textContent => ingen HTML-tolkning av användarinmatning
    bookingFeedback.textContent = `Tack ${booking.customerName}! Din bokning på "${course.title}" (${booking.format}) är registrerad.`;
    billingAddressInput.value = '';
    customerMobileInput.value = '';
  });
};

const initBookingPage = () => {
  const courseId = getQueryParam('courseId');
  const preselectedFormat = getQueryParam('format');
  const course = getCourseById(courseId);

  renderCourseSummary(course, preselectedFormat);
  syncAuthUI();

  const authMode = document.querySelector('#auth-mode');
  const authNameGroup = document.querySelector('#auth-name-group');
  const authNameInput = document.querySelector('#auth-name');
  const authEmailInput = document.querySelector('#auth-email');
  const authPasswordInput = document.querySelector('#auth-password');
  const authForm = document.querySelector('#auth-form');
  const authFeedback = document.querySelector('#auth-feedback');
  const logoutBtn = document.querySelector('#logout-btn');
  const bookingForm = document.querySelector('#booking-form');
  const bookingFeedback = document.querySelector('#booking-feedback');
  const formatSelect = document.querySelector('#booking-format');
  const customerNameInput = document.querySelector('#customer-name');
  const billingAddressInput = document.querySelector('#billing-address');
  const customerEmailInput = document.querySelector('#customer-email');
  const customerMobileInput = document.querySelector('#customer-mobile');

  initAuthModeToggle({ authMode, authNameGroup, authNameInput });
  initAuthForm({
    authMode,
    authForm,
    authFeedback,
    authNameInput,
    authEmailInput,
    authPasswordInput,
  });
  initLogoutHandler(logoutBtn);
  initBookingForm({
    bookingForm,
    bookingFeedback,
    course,
    formatSelect,
    customerNameInput,
    billingAddressInput,
    customerEmailInput,
    customerMobileInput,
  });
};

document.addEventListener('DOMContentLoaded', initBookingPage);
