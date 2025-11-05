const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('nav-menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('active');
  const icon = toggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// ---- ADD SHADOW + WHITE BACKGROUND ON SCROLL ----
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');

  if (window.scrollY > 50) {
    nav.style.boxShadow = "0 1px 6px rgba(0,0,0,0.15)";
    nav.style.height = "85px";
    nav.style.backgroundColor = "#ffffff"; // white background on scroll
    nav.style.transition = "all 0.3s ease"; // smooth transition
  } else {
    nav.style.boxShadow = "none";
    nav.style.height = "95px";
    nav.style.backgroundColor = "transparent"; // original color
  }
});


// ---- SMOOTH SCROLL ----

// ----------- skills start ------------



// Generate circular dots dynamically
const circles = document.querySelectorAll('.circle');

circles.forEach(elem => {
  const dots = +elem.getAttribute('data-dots');
  const percent = +elem.getAttribute('data-percent');
  const marked = Math.floor((dots * percent) / 100);
  const rotate = 360 / dots;

  for (let i = 0; i < dots; i++) {
    const point = document.createElement('div');
    point.classList.add('point');
    point.style.setProperty('--i', i);
    point.style.setProperty('--rot', `${rotate}deg`);
    if (i < marked) point.classList.add('marked');
    elem.appendChild(point);
  }
});

// Add scroll animation for right side circles
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  },
  { threshold: 0.5 }
);

circles.forEach(circle => observer.observe(circle));

// ----------- skills end ------------

//---------------- PROJECTS START-----------
const projects = {
  project1: {
    title: "Online Market",
    img: "images/project1.jpg",
    client: "Online Market",
    category: "Web Site",
    date: "01 December 2024",
    url: "www.example.com"
  },
  project2: {
    title: "Travel Agency",
    img: "images/project2.jpg",
    client: "Adventure Travel",
    category: "Web App",
    date: "15 November 2024",
    url: "www.travelworld.com"
  },
  project3: {
    title: "Personal Portfolio",
    img: "images/project3.jpg",
    client: "Freelancer",
    category: "Portfolio",
    date: "05 October 2024",
    url: "www.portfolio.com"
  },
  project4: {
    title: "Restaurant Website",
    img: "images/project4.jpg",
    client: "FoodHub",
    category: "Restaurant Site",
    date: "12 September 2024",
    url: "www.foodhub.com"
  },
  project5: {
    title: "Fitness App",
    img: "images/67c9df6daa2103711bbf29f2_future-webdesign.jpg",
    client: "Fitness Club",
    category: "Web App",
    date: "18 August 2024",
    url: "www.fitlife.com"
  },
  project6: {
    title: "Real Estate Portal",
    img: "images/project6.jpg",
    client: "HomeFinder",
    category: "Property Website",
    date: "25 July 2024",
    url: "www.homefinder.com"
  }
};

const boxes = document.querySelectorAll(".port_box");
const modal = document.getElementById("project_modal");
const modalContent = document.getElementById("modal_content_area");
const closeModal = document.querySelector(".close_modal");

boxes.forEach(box => {
  box.addEventListener("click", () => {
    const id = box.dataset.project;
    const p = projects[id];
    modalContent.innerHTML = `
      <img src="${p.img}" alt="${p.title}" style="width:100%; border-radius:10px; margin-bottom:15px;">
      <h2 style="color:#00c9ff; margin-bottom:10px;">${p.title}</h2>
      <div class="project_details">
        <p><strong>Client:</strong> ${p.client}</p>
        <p><strong>Category:</strong> ${p.category}</p>
        <p><strong>Date:</strong> ${p.date}</p>
        <p><strong>Project URL:</strong> <a href="https://${p.url}" target="_blank">${p.url}</a></p>
      </div>
    `;
    modal.style.display = "flex";
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
//---------------- PROJECTS END-----------

  AOS.init({
    duration: 1000, // animation duration (ms)
    easing: "ease-in-out", // smooth motion
    once: true, // animation triggers once
    offset: 100, // distance before trigger
  });
