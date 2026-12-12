const initHomePage = () => {
  const popularGrid = document.querySelector('#popular-grid');
  const allCoursesGrid = document.querySelector('#all-courses-grid');
  const formatFilter = document.querySelector('#format-filter');

  const courses = getCourses();
  const popularCourses = courses.filter((course) => course.popular);

  renderCoursesGrid(popularGrid, popularCourses, './pages/course-details.html');
  renderCoursesGrid(allCoursesGrid, courses, './pages/course-details.html');

  formatFilter.addEventListener('change', (event) => {
    const selected = event.target.value;
    const filtered =
      selected === 'all'
        ? getCourses()
        : getCourses().filter((course) => course.formats.includes(selected));

    renderCoursesGrid(allCoursesGrid, filtered, './pages/course-details.html');
  });
};

document.addEventListener('DOMContentLoaded', initHomePage);
