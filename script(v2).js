document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 DOM fully loaded and parsed.");

  // 🔹 Loading Screen
  const loadingScreen = document.getElementById("loading-screen");
  if (loadingScreen) {
    loadingScreen.style.opacity = "0";
    setTimeout(() => {
      loadingScreen.style.display = "none";
    }, 500);
  }

  // 🔹 Mobile Menu Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navUl = document.querySelector("nav ul");

  if (menuToggle && navUl) {
    menuToggle.addEventListener("click", () => {
      navUl.classList.toggle("show");
      menuToggle.classList.toggle("active");
    });
  }

  // 🔹 Smooth Scrolling for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 🔹 Three.js Torus Animation
  const canvas = document.getElementById("hero-canvas");
  if (canvas) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);

    const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
    const material = new THREE.MeshBasicMaterial({ color: 0x6c5ce7, wireframe: true });
    const torus = new THREE.Mesh(geometry, material);

    scene.add(torus);
    camera.position.z = 30;

    function animate() {
      requestAnimationFrame(animate);
      torus.rotation.x += 0.01;
      torus.rotation.y += 0.005;
      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // 🔹 Skill Cloud
  if (document.querySelector(".content")) {
    const myTags = [
      "JavaScript", "CSS", "HTML", "React", "Python", "Node.js",
      "SQL", "Git", "Express.js", "MongoDB", "TypeScript", "Vue.js",
      "Docker", "AWS", "GraphQL", "Webpack", "Sass", "Redux",
    ];

    TagCloud(".content", myTags, {
      radius: 300,
      maxSpeed: "fast",
      initSpeed: "fast",
      direction: 135,
      keep: true,
    });
  }

  // 🔹 GSAP Animations
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-content", { opacity: 0, y: 100, duration: 1, delay: 0.5 });
    gsap.from(".about-content", { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: "#about", start: "top 80%" } });
    gsap.from(".project-card", { opacity: 0, y: 50, duration: 1, stagger: 0.2, scrollTrigger: { trigger: "#projects", start: "top 80%" } });
    gsap.from(".contact-container", { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: "#contact", start: "top 80%" } });
    gsap.from(".about-text", { opacity: 0, x: -100, duration: 1, scrollTrigger: { trigger: ".about-text", start: "top 90%" } });
    gsap.from(".profile-pic img", { opacity: 0, scale: 0.5, duration: 1, scrollTrigger: { trigger: ".profile-pic", start: "top 80%" } });
    gsap.from(".skills-container", { opacity: 0, y: 50, duration: 1.5, scrollTrigger: { trigger: ".skills-container", start: "top 85%", end: "bottom 70%", scrub: 1 } });

    ScrollTrigger.refresh();
  }

  // 🔹 Modal Handling
  const modal = document.getElementById("success-modal");
  const closeButton = document.querySelector(".close-button");
  const contactForm = document.getElementById("contact-form");

  console.log("📝 Contact Form:", contactForm);

  if (!modal || !closeButton || !contactForm) {
    console.error("❌ Modal, close button, or contact form not found in the DOM.");
    return;
  }

  function openModal() {
    modal.style.display = "flex";
  }

  closeButton.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });

  // 🔹 Initialize EmailJS (IMPORTANT)
  emailjs.init("SmqZ89lRPIr5Ybsbl"); // Replace with your actual public key from EmailJS

  // 🔹 Form Submission Handling
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("✔ Form submitted!");

    // Capture form values
    const formData = new FormData(contactForm);
    console.log("Form Data:", Object.fromEntries(formData.entries()));

    // Check if fields are not empty
    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !message) {
      alert("❌ Please fill in all the fields.");
      return;
    }

    const serviceID = "service_fis9mwj"; // Replace with your EmailJS service ID
    const templateID = "template_aj3mw5o"; // Replace with your EmailJS template ID

    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
        console.log("✅ Email sent successfully!");
        openModal();
        contactForm.reset();
      })
      .catch((error) => {
        alert("❌ Failed to send message. Please try again.");
        console.error("EmailJS Error:", error);
      });
  });
});
