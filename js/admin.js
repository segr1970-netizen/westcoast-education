const renderAdminCourseBookings = (container) => {
  const courses = getCourses();
  container.innerHTML = '';

  courses.forEach((course) => {
    const bookings = getBookingsByCourseId(course.id);
    const card = document.createElement('article');
    card.className = 'admin-course-item';

    const bookingsHtml =
      bookings.length === 0
        ? '<p class="muted">Inga bokade kunder ännu.</p>'
        : `
          <ul class="bookings-sublist">
            ${bookings
              .map(
                (b) => `
                <li>
                  <strong>${b.customerName}</strong> (${b.format})<br />
                  <span>E-post: ${b.email} | Mobil: ${b.mobile}</span><br />
                  <span>Fakturaadress: ${b.billingAddress}</span>
                </li>
              `,
              )
              .join('')}
          </ul>
        `;

    card.innerHTML = `
      <div class="admin-course-header">
        <div>
          <span class="course-meta">${course.courseNumber} • ${course.days} dagar • ${formatPrice(course.price)}</span>
          <h3>${course.title}</h3>
        </div>
        <span class="badge">${bookings.length} bokade</span>
      </div>
      ${bookingsHtml}
    `;

    container.appendChild(card);
  });
};

const initAdminPage = () => {
  const form = document.querySelector('#add-course-form');
  const feedback = document.querySelector('#admin-feedback');
  const listContainer = document.querySelector('#course-bookings-list');

  renderAdminCourseBookings(listContainer);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const newCourse = addCourse({
      title: document.querySelector('#course-title').value.trim(),
      courseNumber: document.querySelector('#course-number').value.trim(),
      days: document.querySelector('#course-days').value,
      price: document.querySelector('#course-price').value,
    });

    feedback.textContent = `Kursen "${newCourse.title}" (${newCourse.courseNumber}) har lagts till.`;
    form.reset();
    renderAdminCourseBookings(listContainer);
  });
};

document.addEventListener('DOMContentLoaded', initAdminPage);
