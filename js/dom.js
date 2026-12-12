const getQueryParam = (paramName) => {
  const params = new URLSearchParams(window.location.search);
  return params.get(paramName);
};

const formatFormats = (formats) =>
  Array.isArray(formats) && formats.length > 0
    ? formats.join(' / ')
    : 'Klassrum / Distans';

const formatPrice = (price) => `${Number(price).toLocaleString('sv-SE')} kr`;

const createCourseCard = (course, detailsHref) => {
  const card = document.createElement('article');
  card.className = 'course-card';

  const badge = course.popular
    ? '<span class="badge badge-popular">Populär</span>'
    : '';

  card.innerHTML = `
    <div class="course-card-image">
      <img src="${course.imageUrl}" alt="${course.title}" />
      ${badge}
    </div>
    <div class="course-card-body">
      <p class="course-meta">${course.courseNumber} • ${course.days} dagar</p>
      <h3>${course.title}</h3>
      <p class="course-desc">${course.description}</p>
      <ul class="course-specs">
        <li><strong>Format:</strong> ${formatFormats(course.formats)}</li>
        <li><strong>Startdatum:</strong> ${course.startDate}</li>
        <li><strong>Pris:</strong> ${formatPrice(course.price)}</li>
      </ul>
      <a class="btn btn-primary" href="${detailsHref}?courseId=${course.id}">
        Visa kursdetaljer
      </a>
    </div>
  `;

  return card;
};

const renderCoursesGrid = (container, courses, detailsHref) => {
  container.innerHTML = '';

  if (courses.length === 0) {
    container.innerHTML = '<p class="empty-state">Inga kurser hittades.</p>';
    return;
  }

  courses.forEach((course) => {
    container.appendChild(createCourseCard(course, detailsHref));
  });
};
