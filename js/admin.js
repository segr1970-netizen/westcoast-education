const renderBookingsSublist = (bookings) => {
  if (bookings.length === 0) {
    return '<p class="muted">Inga bokade kunder ännu.</p>';
  }

  return `
    <ul class="bookings-sublist">
      ${bookings
        .map(
          (b) => `
          <li>
            <strong>${escapeHtml(b.customerName)}</strong> (${escapeHtml(b.format)})<br />
            <span>E-post: ${escapeHtml(b.email)} | Mobil: ${escapeHtml(b.mobile)}</span><br />
            <span>Fakturaadress: ${escapeHtml(b.billingAddress)}</span>
          </li>
        `,
        )
        .join('')}
    </ul>
  `;
};

const renderAdminCourseBookings = (container) => {
  if (!container) return;

  const courses = getCourses();
  container.innerHTML = '';

  courses.forEach((course) => {
    const bookings = getBookingsByCourseId(course.id);
    const card = document.createElement('article');
    card.className = 'admin-course-item';

    card.innerHTML = `
      <div class="admin-course-header">
        <div>
          <span class="course-meta">${escapeHtml(course.courseNumber)} • ${escapeHtml(course.days)} dagar • ${formatPrice(course.price)}</span>
          <h3>${escapeHtml(course.title)}</h3>
        </div>
        <span class="badge">${bookings.length} bokade</span>
      </div>
      ${renderBookingsSublist(bookings)}
    `;

    container.appendChild(card);
  });
};

const initAdminPage = () => {
  const form = document.querySelector('#add-course-form');
  const feedback = document.querySelector('#admin-feedback');
  const listContainer = document.querySelector('#course-bookings-list');

  if (!form || !feedback || !listContainer) {
    console.warn('admin.html saknar förväntade element – hoppar över initiering.');
    return;
  }

  const courseTitleInput = form.querySelector('#course-title');
  const courseNumberInput = form.querySelector('#course-number');
  const courseDaysInput = form.querySelector('#course-days');
  const coursePriceInput = form.querySelector('#course-price');
  const coursePopularInput = form.querySelector('#course-popular');

  renderAdminCourseBookings(listContainer);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const courseNumber = courseNumberInput.value.trim();

    if (courseNumberExists(courseNumber)) {
      feedback.textContent = `Kursnummer ${courseNumber} används redan. Välj ett annat.`;
      return;
    }

    const newCourse = addCourse({
      title: courseTitleInput.value.trim(),
      courseNumber,
      days: courseDaysInput.value,
      price: coursePriceInput.value,
      popular: coursePopularInput.checked,
    });

    feedback.textContent = `Kursen "${newCourse.title}" (${newCourse.courseNumber}) har lagts till.`;
    form.reset();
    renderAdminCourseBookings(listContainer);
  });
};

document.addEventListener('DOMContentLoaded', initAdminPage);
