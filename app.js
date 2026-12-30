// The last value is optional: the link to the course details page.
const courses = [
  ["Complete Web Development Bootcamp","Mahmoud Fituri","4.8","2,340","32 hours · 18 sections","$49.99","1516321318423-f06f85e504b3","Person working on a computer","course.html"],
  ["Python Programming for Beginners","Emad Kafu","4.7","1,820","18 hours · 12 sections","$39.99","1515879218367-8466d910aaa4","Code displayed on a computer screen","course-python.html"],
  ["Data Analysis with Python","Ahmed Algellali","4.9","3,120","24 hours · 15 sections","$54.99","1551288049-bebda4e38f71","Data analytics dashboard","course-data-analysis.html"],
  ["UI/UX Design Fundamentals","Mustafa Osama","4.6","980","14 hours · 10 sections","$34.99","1558655146-d09347e92766","UI and UX design workspace","course-ui-ux.html"],
  ["Java Programming Masterclass","Omar Khaled","4.8","1,450","26 hours · 16 sections","$44.99","1515879218367-8466d910aaa4","Java programming code","course-java.html"],
  ["C++ Programming: From Basics to OOP","Ali Mansour","4.7","1,120","22 hours · 14 sections","$42.99","1518770660439-4636190af475","Computer hardware"],
  ["Database Design with SQL","Sara Ibrahim","4.8","860","16 hours · 11 sections","$36.99","1544383835-bda2bc66a55d","Database analytics"],
  ["Mobile App Development with Flutter","Yousef Adel","4.9","1,030","28 hours · 17 sections","$49.99","1551650975-87deedd944c3","Mobile application development"],
  ["Cybersecurity Fundamentals","Nour Ahmed","4.8","1,670","20 hours · 13 sections","$39.99","1550751827-4bd374c3f58b","Cybersecurity concept"],
  ["Graphic Design Fundamentals","Mariam Salem","4.6","740","15 hours · 9 sections","$32.99","1545235617-9465d2a55698","Graphic design workspace"]
];

const grid = document.getElementById("course-grid");
const status = document.getElementById("search-status");
const noResults = document.getElementById("no-results");
const input = document.getElementById("top-input");
const form = document.getElementById("top-search");

grid.innerHTML = courses.map(c => `
  <article class="course-card">
    <img class="course-image" src="https://images.unsplash.com/photo-${c[6]}?auto=format&fit=crop&w=800&q=80" alt="${c[7]}" loading="lazy">
    <div class="course-body">
      <h3 class="course-title">${c[8] ? `<a href="${c[8]}">${c[0]}</a>` : c[0]}</h3>
      <p class="instructor">${c[1]}</p>
      <div class="rating"><strong>${c[2]}</strong><span class="stars" aria-label="${c[2]} out of 5 stars">★★★★★</span><span class="reviews">(${c[3]})</span></div>
      <div class="meta">${c[4]}</div>
      <p class="price">${c[5]}</p>
    </div>
  </article>
`).join("");

function search(value) {
  const words = value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  let shown = 0;
  grid.querySelectorAll(":scope > .course-card").forEach(card => {
    const text = card.textContent.toLocaleLowerCase();
    card.hidden = !words.every(word => text.includes(word));
    if (!card.hidden) shown++;
  });
  status.textContent = words.length
    ? (shown ? `Found ${shown} ${shown === 1 ? "course" : "courses"}` : "No courses found")
    : `Showing all ${shown} courses`;
  noResults.hidden = shown !== 0;
}

input.addEventListener("input", () => search(input.value));

input.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    input.value = "";
    search("");
  }
});

form.addEventListener("submit", e => {
  e.preventDefault();
  search(input.value);
  document.getElementById("courses").scrollIntoView({ behavior:"smooth" });
});

search("");
