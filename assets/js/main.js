/**
 * ZENFLOW - Main JavaScript
 * Yoga, Pilates & Nutrition Platform
 */

document.addEventListener("DOMContentLoaded", () => {
  enableSmoothScroll();
  enableNavbarScrollEffect();
  enableAnimationsObserver();
  enableMobileMenu();
  enableCounterAnimation();
  
  // Initialize page-specific functionality
  if (document.getElementById("yoga-grid")) {
    initYogaListing();
  }
  if (document.getElementById("pilates-grid")) {
    initPilatesListing();
  }
  if (document.getElementById("recipes-grid")) {
    initRecipesListing();
  }
  if (document.getElementById("session-detail")) {
    initSessionDetail();
  }
  if (document.getElementById("recipe-detail")) {
    initRecipeDetail();
  }
  if (document.getElementById("faq-container")) {
    initFAQ();
  }
});

// ============================================
// SMOOTH SCROLL
// ============================================
function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function enableNavbarScrollEffect() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// ============================================
// ANIMATIONS OBSERVER
// ============================================
function enableAnimationsObserver() {
  const animatedElements = document.querySelectorAll(
    ".fade-in-up, .slide-in-left, .slide-in-right, .scale-in"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  animatedElements.forEach((el) => observer.observe(el));
}

// ============================================
// MOBILE MENU
// ============================================
function enableMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  
  if (!menuToggle) return;

  menuToggle.addEventListener("click", () => {
    if (mobileMenu) {
      mobileMenu.classList.toggle("hidden");
    }
    
    const icon = menuToggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-times");
    }
  });
}

// ============================================
// COUNTER ANIMATION
// ============================================
function enableCounterAnimation() {
  const counters = document.querySelectorAll("[data-target]");
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute("data-target"));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

// ============================================
// YOGA LISTING
// ============================================
async function initYogaListing() {
  const grid = document.getElementById("yoga-grid");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const searchInput = document.getElementById("search-input");
  
  let sessions = [];
  
  try {
    const response = await fetch("/assets/data/yoga.json");
    sessions = await response.json();
    renderSessions(sessions, grid, "yoga");
  } catch (error) {
    console.error("Error loading yoga sessions:", error);
    grid.innerHTML = '<p class="text-center text-gray-500 col-span-full">Erreur de chargement des séances</p>';
  }

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.getAttribute("data-filter");
      const filtered = filter === "all" 
        ? sessions 
        : sessions.filter((s) => s.style === filter || s.level === filter);
      
      renderSessions(filtered, grid, "yoga");
    });
  });

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = sessions.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.description.toLowerCase().includes(query) ||
          s.style.toLowerCase().includes(query)
      );
      renderSessions(filtered, grid, "yoga");
    });
  }
}

// ============================================
// PILATES LISTING
// ============================================
async function initPilatesListing() {
  const grid = document.getElementById("pilates-grid");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const searchInput = document.getElementById("search-input");
  
  let sessions = [];
  
  try {
    const response = await fetch("/assets/data/pilates.json");
    sessions = await response.json();
    renderSessions(sessions, grid, "pilates");
  } catch (error) {
    console.error("Error loading pilates sessions:", error);
    grid.innerHTML = '<p class="text-center text-gray-500 col-span-full">Erreur de chargement des séances</p>';
  }

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.getAttribute("data-filter");
      const filtered = filter === "all" 
        ? sessions 
        : sessions.filter((s) => s.focus === filter || s.level === filter);
      
      renderSessions(filtered, grid, "pilates");
    });
  });

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = sessions.filter(
        (s) =>
          s.title.toLowerCase().includes(query) ||
          s.description.toLowerCase().includes(query) ||
          s.focus.toLowerCase().includes(query)
      );
      renderSessions(filtered, grid, "pilates");
    });
  }
}

// ============================================
// RECIPES LISTING
// ============================================
async function initRecipesListing() {
  const grid = document.getElementById("recipes-grid");
  const filterBtns = document.querySelectorAll("[data-filter]");
  const searchInput = document.getElementById("search-input");
  
  let recipes = [];
  
  try {
    const response = await fetch("/assets/data/recipes.json");
    recipes = await response.json();
    renderRecipes(recipes, grid);
  } catch (error) {
    console.error("Error loading recipes:", error);
    grid.innerHTML = '<p class="text-center text-gray-500 col-span-full">Erreur de chargement des recettes</p>';
  }

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.getAttribute("data-filter");
      const filtered = filter === "all" 
        ? recipes 
        : recipes.filter((r) => r.category === filter || r.diet === filter);
      
      renderRecipes(filtered, grid);
    });
  });

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = recipes.filter(
        (r) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.ingredients.some((i) => i.toLowerCase().includes(query))
      );
      renderRecipes(filtered, grid);
    });
  }
}

// ============================================
// RENDER SESSIONS (Yoga/Pilates)
// ============================================
function renderSessions(sessions, container, type) {
  if (!container) return;
  
  if (sessions.length === 0) {
    container.innerHTML = '<p class="text-center text-gray-500 col-span-full py-12">Aucune séance trouvée</p>';
    return;
  }

  const colorClass = type === "yoga" ? "teal" : "blue";
  const detailPage = type === "yoga" ? "/pages/yoga/detail.html" : "/pages/pilates/detail.html";

  container.innerHTML = sessions
    .map(
      (session) => `
      <article class="card-light rounded-2xl overflow-hidden group">
        <div class="relative overflow-hidden">
          <img 
            src="${session.thumbnail}" 
            alt="${session.title}" 
            class="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute top-4 left-4 flex gap-2">
            <span class="px-3 py-1 bg-${colorClass}-500 text-white text-xs font-semibold rounded-full">
              ${session.style || session.focus}
            </span>
            <span class="px-3 py-1 bg-white/90 text-gray-700 text-xs font-semibold rounded-full">
              ${session.level}
            </span>
          </div>
          <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span class="px-3 py-1 bg-white/90 text-gray-700 text-xs font-semibold rounded-full">
              <i class="fas fa-clock mr-1"></i>${session.duration} min
            </span>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-gray-800 mb-2 group-hover:text-${colorClass}-500 transition-colors">
            ${session.title}
          </h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-2">
            ${session.description}
          </p>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <img src="${session.instructor.avatar}" alt="${session.instructor.name}" class="w-8 h-8 rounded-full object-cover" />
              <span class="text-sm text-gray-500">${session.instructor.name}</span>
            </div>
            <a href="${detailPage}?id=${session.id}" class="text-${colorClass}-500 hover:text-${colorClass}-600 font-semibold text-sm transition-colors">
              Voir <i class="fas fa-arrow-right ml-1"></i>
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// ============================================
// RENDER RECIPES
// ============================================
function renderRecipes(recipes, container) {
  if (!container) return;
  
  if (recipes.length === 0) {
    container.innerHTML = '<p class="text-center text-gray-500 col-span-full py-12">Aucune recette trouvée</p>';
    return;
  }

  container.innerHTML = recipes
    .map(
      (recipe) => `
      <article class="card-light rounded-2xl overflow-hidden group">
        <div class="relative overflow-hidden">
          <img 
            src="${recipe.thumbnail}" 
            alt="${recipe.title}" 
            class="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="absolute top-4 left-4 flex gap-2">
            <span class="px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
              ${recipe.category}
            </span>
            ${recipe.diet ? `<span class="px-3 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full">${recipe.diet}</span>` : ''}
          </div>
          <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span class="px-3 py-1 bg-white/90 text-gray-700 text-xs font-semibold rounded-full">
              <i class="fas fa-fire mr-1"></i>${recipe.calories} kcal
            </span>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-500 transition-colors">
            ${recipe.title}
          </h3>
          <p class="text-gray-600 text-sm mb-4 line-clamp-2">
            ${recipe.description}
          </p>
          <div class="flex items-center justify-between text-sm text-gray-500">
            <div class="flex items-center gap-4">
              <span><i class="fas fa-clock mr-1"></i>${recipe.prepTime + recipe.cookTime} min</span>
              <span><i class="fas fa-utensils mr-1"></i>${recipe.servings} pers.</span>
            </div>
            <a href="/pages/recipes/detail.html?id=${recipe.id}" class="text-orange-500 hover:text-orange-600 font-semibold transition-colors">
              Voir <i class="fas fa-arrow-right ml-1"></i>
            </a>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// ============================================
// SESSION DETAIL PAGE
// ============================================
async function initSessionDetail() {
  const container = document.getElementById("session-detail");
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");
  const type = window.location.pathname.includes("yoga") ? "yoga" : "pilates";

  if (!id) {
    container.innerHTML = '<p class="text-center text-gray-500">Session non trouvée</p>';
    return;
  }

  try {
    const response = await fetch(`/assets/data/${type}.json`);
    const sessions = await response.json();
    const session = sessions.find((s) => s.id === id);

    if (!session) {
      container.innerHTML = '<p class="text-center text-gray-500">Session non trouvée</p>';
      return;
    }

    document.title = `${session.title} - ZENFLOW`;
    renderSessionDetail(session, container, type);
  } catch (error) {
    console.error("Error loading session:", error);
    container.innerHTML = '<p class="text-center text-gray-500">Erreur de chargement</p>';
  }
}

function renderSessionDetail(session, container, type) {
  const colorClass = type === "yoga" ? "teal" : "blue";
  
  container.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <!-- Video Player -->
      <div class="relative rounded-2xl overflow-hidden mb-8 shadow-2xl">
        <div class="video-container">
          <iframe 
            src="${session.video}" 
            title="${session.title}"
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen
          ></iframe>
        </div>
      </div>

      <!-- Session Info -->
      <div class="bg-white rounded-2xl p-8 shadow-lg mb-8">
        <div class="flex flex-wrap gap-3 mb-4">
          <span class="px-4 py-2 bg-${colorClass}-100 text-${colorClass}-700 rounded-full text-sm font-semibold">
            ${session.style || session.focus}
          </span>
          <span class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
            ${session.level}
          </span>
          <span class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
            <i class="fas fa-clock mr-1"></i>${session.duration} min
          </span>
        </div>
        
        <h1 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">${session.title}</h1>
        <p class="text-gray-600 text-lg mb-6">${session.description}</p>

        <!-- Instructor -->
        <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
          <img src="${session.instructor.avatar}" alt="${session.instructor.name}" class="w-16 h-16 rounded-full object-cover" />
          <div>
            <p class="font-semibold text-gray-800">${session.instructor.name}</p>
            <p class="text-sm text-gray-500">${session.instructor.bio}</p>
          </div>
        </div>
      </div>

      <!-- Benefits -->
      <div class="bg-white rounded-2xl p-8 shadow-lg mb-8">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">
          <i class="fas fa-heart text-${colorClass}-500 mr-2"></i>Bienfaits
        </h2>
        <div class="grid md:grid-cols-2 gap-4">
          ${session.benefits.map(benefit => `
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 bg-${colorClass}-100 rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-check text-${colorClass}-500"></i>
              </div>
              <p class="text-gray-600">${benefit}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Equipment -->
      ${session.equipment && session.equipment.length > 0 ? `
        <div class="bg-white rounded-2xl p-8 shadow-lg">
          <h2 class="text-2xl font-bold text-gray-800 mb-6">
            <i class="fas fa-dumbbell text-${colorClass}-500 mr-2"></i>Équipement nécessaire
          </h2>
          <div class="flex flex-wrap gap-3">
            ${session.equipment.map(item => `
              <span class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm">
                ${item}
              </span>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// ============================================
// RECIPE DETAIL PAGE
// ============================================
async function initRecipeDetail() {
  const container = document.getElementById("recipe-detail");
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");

  if (!id) {
    container.innerHTML = '<p class="text-center text-gray-500">Recette non trouvée</p>';
    return;
  }

  try {
    const response = await fetch("/assets/data/recipes.json");
    const recipes = await response.json();
    const recipe = recipes.find((r) => r.id === id);

    if (!recipe) {
      container.innerHTML = '<p class="text-center text-gray-500">Recette non trouvée</p>';
      return;
    }

    document.title = `${recipe.title} - ZENFLOW`;
    renderRecipeDetail(recipe, container);
  } catch (error) {
    console.error("Error loading recipe:", error);
    container.innerHTML = '<p class="text-center text-gray-500">Erreur de chargement</p>';
  }
}

function renderRecipeDetail(recipe, container) {
  container.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <!-- Hero Image -->
      <div class="relative rounded-2xl overflow-hidden mb-8 shadow-2xl">
        <img src="${recipe.thumbnail}" alt="${recipe.title}" class="w-full h-64 md:h-96 object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6">
          <div class="flex flex-wrap gap-2 mb-3">
            <span class="px-3 py-1 bg-orange-500 text-white text-sm font-semibold rounded-full">
              ${recipe.category}
            </span>
            ${recipe.diet ? `<span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${recipe.diet}</span>` : ''}
          </div>
          <h1 class="text-3xl md:text-4xl font-bold text-white">${recipe.title}</h1>
        </div>
      </div>

      <!-- Quick Info -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div class="bg-white rounded-xl p-4 text-center shadow-lg">
          <i class="fas fa-clock text-2xl text-orange-500 mb-2"></i>
          <p class="text-sm text-gray-500">Préparation</p>
          <p class="font-bold text-gray-800">${recipe.prepTime} min</p>
        </div>
        <div class="bg-white rounded-xl p-4 text-center shadow-lg">
          <i class="fas fa-fire text-2xl text-orange-500 mb-2"></i>
          <p class="text-sm text-gray-500">Cuisson</p>
          <p class="font-bold text-gray-800">${recipe.cookTime} min</p>
        </div>
        <div class="bg-white rounded-xl p-4 text-center shadow-lg">
          <i class="fas fa-users text-2xl text-orange-500 mb-2"></i>
          <p class="text-sm text-gray-500">Portions</p>
          <p class="font-bold text-gray-800">${recipe.servings}</p>
        </div>
        <div class="bg-white rounded-xl p-4 text-center shadow-lg">
          <i class="fas fa-bolt text-2xl text-orange-500 mb-2"></i>
          <p class="text-sm text-gray-500">Calories</p>
          <p class="font-bold text-gray-800">${recipe.calories} kcal</p>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <!-- Ingredients -->
        <div class="md:col-span-1">
          <div class="bg-white rounded-2xl p-6 shadow-lg sticky top-24">
            <h2 class="text-xl font-bold text-gray-800 mb-4">
              <i class="fas fa-carrot text-orange-500 mr-2"></i>Ingrédients
            </h2>
            <ul class="space-y-3">
              ${recipe.ingredients.map(ing => `
                <li class="flex items-start gap-3">
                  <input type="checkbox" class="ingredient-checkbox mt-1" />
                  <span class="text-gray-600">${ing}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <!-- Instructions -->
        <div class="md:col-span-2">
          <div class="bg-white rounded-2xl p-6 shadow-lg mb-8">
            <h2 class="text-xl font-bold text-gray-800 mb-4">
              <i class="fas fa-list-ol text-orange-500 mr-2"></i>Instructions
            </h2>
            <ol class="space-y-6">
              ${recipe.instructions.map((step, index) => `
                <li class="flex gap-4">
                  <div class="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    ${index + 1}
                  </div>
                  <p class="text-gray-600 pt-1">${step}</p>
                </li>
              `).join('')}
            </ol>
          </div>

          <!-- Nutrition Facts -->
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <h2 class="text-xl font-bold text-gray-800 mb-4">
              <i class="fas fa-chart-pie text-orange-500 mr-2"></i>Valeurs nutritionnelles
            </h2>
            <div class="grid grid-cols-2 gap-4">
              <div class="p-4 bg-gray-50 rounded-xl">
                <p class="text-sm text-gray-500">Protéines</p>
                <p class="text-xl font-bold text-gray-800">${recipe.nutrition.protein}g</p>
              </div>
              <div class="p-4 bg-gray-50 rounded-xl">
                <p class="text-sm text-gray-500">Glucides</p>
                <p class="text-xl font-bold text-gray-800">${recipe.nutrition.carbs}g</p>
              </div>
              <div class="p-4 bg-gray-50 rounded-xl">
                <p class="text-sm text-gray-500">Lipides</p>
                <p class="text-xl font-bold text-gray-800">${recipe.nutrition.fat}g</p>
              </div>
              <div class="p-4 bg-gray-50 rounded-xl">
                <p class="text-sm text-gray-500">Fibres</p>
                <p class="text-xl font-bold text-gray-800">${recipe.nutrition.fiber}g</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      ${recipe.video ? `
        <!-- Video -->
        <div class="mt-8 bg-white rounded-2xl p-6 shadow-lg">
          <h2 class="text-xl font-bold text-gray-800 mb-4">
            <i class="fas fa-video text-orange-500 mr-2"></i>Vidéo de la recette
          </h2>
          <div class="video-container rounded-xl overflow-hidden">
            <iframe 
              src="${recipe.video}" 
              title="${recipe.title}"
              frameborder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen
            ></iframe>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  // Add checkbox functionality
  document.querySelectorAll('.ingredient-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const label = this.nextElementSibling;
      if (this.checked) {
        label.classList.add('line-through', 'text-gray-400');
      } else {
        label.classList.remove('line-through', 'text-gray-400');
      }
    });
  });
}

// ============================================
// FAQ ACCORDION
// ============================================
function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");
  
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    question.addEventListener("click", () => {
      const isOpen = !answer.classList.contains("hidden");
      
      // Close all
      document.querySelectorAll(".faq-answer").forEach((a) => a.classList.add("hidden"));
      document.querySelectorAll(".faq-icon").forEach((i) => {
        i.classList.remove("rotate-180");
      });

      // Open clicked if was closed
      if (!isOpen) {
        answer.classList.remove("hidden");
        icon.classList.add("rotate-180");
      }
    });
  });
}

// ============================================
// NEWSLETTER FORM
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      
      // Show success message
      newsletterForm.innerHTML = `
        <div class="text-center py-4">
          <i class="fas fa-check-circle text-4xl text-emerald-500 mb-3"></i>
          <p class="text-gray-700 font-semibold">Merci pour votre inscription !</p>
          <p class="text-gray-500 text-sm">Vous recevrez bientôt nos dernières actualités.</p>
        </div>
      `;
    });
  }
});
