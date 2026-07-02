// 1. Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  lerp: 0.1,
  duration: 1.5,
  smoothWheel: true,
});
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Three.js Particle Background
const initThreeJS = () => {
  const canvas = document.createElement('canvas');
  canvas.id = 'webgl-canvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = '-2';
  canvas.style.pointerEvents = 'none';
  document.body.prepend(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 10;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 1000;
  const posArray = new Float32Array(particlesCount * 3);

  for(let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 20;
  }
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: '#F97316',
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending
  });

  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);

  // Secondary red particles
  const posArray2 = new Float32Array(300 * 3);
  for(let i = 0; i < 300 * 3; i++) posArray2[i] = (Math.random() - 0.5) * 18;
  const geo2 = new THREE.BufferGeometry();
  geo2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3));
  const mat2 = new THREE.PointsMaterial({ size: 0.05, color: '#EF4444', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
  const mesh2 = new THREE.Points(geo2, mat2);
  scene.add(mesh2);
  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;
  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) - 0.5;
    mouseY = (event.clientY / window.innerHeight) - 0.5;
  });

  const clock = new THREE.Clock();

  const tick = () => {
    const elapsedTime = clock.getElapsedTime();
    particlesMesh.rotation.y = elapsedTime * 0.05 + mouseX * 0.5;
    particlesMesh.rotation.x = elapsedTime * 0.02 + mouseY * 0.5;
    mesh2.rotation.y = -elapsedTime * 0.03 + mouseX * 0.3;
    mesh2.rotation.z = elapsedTime * 0.01;
    renderer.render(scene, camera);
    window.requestAnimationFrame(tick);
  };
  tick();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
};

// 3. Typewriter Effect
const initTypewriter = () => {
  const el = document.getElementById('typewriter-text');
  if (!el) return;
  
  const words = ["Full Stack Developer", "AI Enthusiast", "Java Developer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      el.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500;
    }
    setTimeout(type, typeSpeed);
  };
  type();
};

document.addEventListener('DOMContentLoaded', () => {
  initThreeJS();
  initTypewriter();

  // Glass Navbar scroll effect
  const header = document.querySelector('.app-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('glass');
      header.style.background = 'rgba(11, 11, 11, 0.6)';
    } else {
      header.classList.remove('glass');
      header.style.background = 'transparent';
    }
  });

  // Initialize Lucide icons
  const initLucideIcons = () => {
    if (window.lucide) {
      lucide.createIcons();
    } else {
      setTimeout(initLucideIcons, 100);
    }
  };
  initLucideIcons();
  
  // Navigation
  const navLinks = document.querySelectorAll('.site-nav a');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        event.preventDefault();
        const target = document.querySelector(href);
        if (target) lenis.scrollTo(target);
      }
    });
  });

  // GSAP Scroll Animations
  gsap.registerPlugin(ScrollTrigger);
  const sections = document.querySelectorAll('.page');
  sections.forEach((sec) => {
    gsap.fromTo(sec, 
      { opacity: 0, y: 50 }, 
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "power2.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 85%", 
        }
      }
    );
  });

});
