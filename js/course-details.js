const renderCourseDetails = (container, course) => {
  if (!course) {
    container.innerHTML = `
      <div class="details-body">
        <h1>Kursen hittades inte</h1>
        <p>Kontrollera länken eller gå tillbaka till kurslistan.</p>
        <a class="btn btn-primary" href="../index.html">Till startsidan</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="details-image">
      <img src="${escapeHtml(course.imageUrl)}" alt="${escapeHtml(course.title)}" />
    </div>
    <div class="details-body">
      <span class="course-meta">Kursnummer: ${escapeHtml(course.courseNumber)}</span>
      <h1>${escapeHtml(course.title)}</h1>
      <p class="details-description">${escapeHtml(course.description)}</p>

      <div class="details-grid">
        <div class="detail-item">
          <strong>Kursnummer</strong>
          <span>${escapeHtml(course.courseNumber)}</span>
        </div>
        <div class="detail-item">
          <strong>Antal dagar</strong>
          <span>${escapeHtml(course.days)} dagar</span>
        </div>
        <div class="detail-item">
          <strong>Tillgängliga format</strong>
          <span>${formatFormats(course.formats)}</span>
        </div>
        <div class="detail-item">
          <strong>Planerat datum</strong>
          <span>${escapeHtml(course.startDate)}</span>
        </div>
        <div class="detail-item">
          <strong>Kostnad</strong>
          <span>${formatPrice(course.price)}</span>
        </div>
      </div>

      <div class="booking-cta">
        <label for="booking-format">Välj studieform:</label>
        <select id="booking-format">${createOptionsHtml(course.formats)}</select>
        <button id="go-to-booking" class="btn btn-primary" type="button">
          Boka kurs
        </button>
      </div>
    </div>
  `;

  const bookBtn = document.querySelector('#go-to-booking');
  const formatSelect = document.querySelector('#booking-format');

  bookBtn.addEventListener('click', () => {
    const chosenFormat = encodeURIComponent(formatSelect.value);
    window.location.href = `./booking.html?courseId=${encodeURIComponent(course.id)}&format=${chosenFormat}`;
  });
};

const initCourseDetailsPage = () => {
  const container = document.querySelector('#course-details-container');
  const courseId = getQueryParam('courseId');
  const course = getCourseById(courseId);

  renderCourseDetails(container, course);
};

document.addEventListener('DOMContentLoaded', initCourseDetailsPage);
