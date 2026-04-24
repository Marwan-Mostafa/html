const user = {
  name: "Marwan Mostafa",
  role: "Frontend Developer",
  location: "Cairo, Egypt",
  bio: "Frontend developer focused on building clean, modern UI with performance and UX in mind.",
  projects: 20,
  clients: 12,
  rating: 7.9,
  avatar: "img/m.jpg",
  skills: ["HTML", "CSS", "Tailwind", "JavaScript", "Git"]
};

// ===== RENDER =====
document.getElementById("name").textContent = user.name;
document.getElementById("role").textContent = user.role;
document.getElementById("location").textContent = user.location;
document.getElementById("bio").textContent = user.bio;
document.getElementById("projects").textContent = user.projects;
document.getElementById("clients").textContent = user.clients;
document.getElementById("rating").textContent = user.rating;
document.getElementById("avatar").src = user.avatar;

// skills
const skills = document.getElementById("skills");

user.skills.forEach(skill => {
  const el = document.createElement("span");
  el.className = "px-3 py-1 text-sm bg-indigo-50 text-indigo-600 rounded-full";
  el.textContent = skill;
  skills.appendChild(el);
});

// ===== FOLLOW STATE =====
let isFollowing = localStorage.getItem("follow") === "true";

function toggleFollow() {
  isFollowing = !isFollowing;
  localStorage.setItem("follow", isFollowing);
  updateFollowUI();
}

function updateFollowUI() {
  const btn = document.getElementById("followBtn");

  if (isFollowing) {
    btn.textContent = "Following ✓";
    btn.className = "flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition";
  } else {
    btn.textContent = "Follow";
    btn.className = "flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition";
  }
}

updateFollowUI();

// ===== MODAL =====
function openModal() {
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// ===== DARK MODE =====
let dark = false;

function toggleTheme() {
  dark = !dark;

  const body = document.getElementById("body");
  const followBtn = document.getElementById("followBtn");
  const avatarWrapper = document.getElementById("avatar");

  // ===== THEME SWITCH =====
  if (dark) {
    body.classList.remove("bg-gray-100", "text-gray-900");
    body.classList.add("bg-gray-900", "text-gray");

    // زرار
    followBtn.classList.remove("bg-indigo-600", "hover:bg-indigo-700");
    followBtn.classList.add("bg-blue-500", "hover:bg-blue-200");

    // Avatar border / glow effect
    avatarWrapper.classList.remove("border-white");
    avatarWrapper.classList.add("border-blue-400", "shadow-lg", "shadow-blue-500/40");

  } else {
    body.classList.remove("bg-gray-900", "text-white");
    body.classList.add("bg-gray-100", "text-gray-900");

    // زرار
    followBtn.classList.remove("bg-blue-500", "hover:bg-blue-600");
    followBtn.classList.add("bg-indigo-600", "hover:bg-indigo-700");

    // Avatar
    avatarWrapper.classList.remove("border-blue-400", "shadow-lg", "shadow-blue-500/40");
    avatarWrapper.classList.add("border-white");
  }
}