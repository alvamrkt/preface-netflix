// Array containing details for the top 5 Sci-Fi Movies for our dynamic slideshow
const topSciFiMovies = [
  {
    title: "Interstellar",
    description:
      "When Earth becomes uninhabitable, a team of explorers undertakes the most important mission in human history: traveling beyond this galaxy to discover whether mankind has a future among the stars.",
    bgImage: "radial-gradient(circle at center, #0f172a, #030a16)", // Using CSS gradients as placeholders for actual images
  },
  {
    title: "Blade Runner 2049",
    description:
      "A new blade runner, Los Angeles Police Department Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos.",
    bgImage: "linear-gradient(135deg, #021329, #082f49)",
  },
  {
    title: "The Matrix",
    description:
      "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
    bgImage: "linear-gradient(135deg, #022c22, #030a16)",
  },
  {
    title: "Dune: Part Two",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family, facing a choice between the love of his life and the fate of the universe.",
    bgImage: "linear-gradient(135deg, #1c1917, #030a16)",
  },
  {
    title: "Inception",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project.",
    bgImage: "linear-gradient(135deg, #1e1b4b, #030a16)",
  },
];

let currentIndex = 0;

// Grab references to HTML elements so JavaScript can update them programmatically
const slideshowElement = document.getElementById("slideshow");
const titleElement = document.getElementById("hero-title");
const descElement = document.getElementById("hero-desc");

// Function to update UI elements with data from the current active index
function updateSlideshow() {
  const activeMovie = topSciFiMovies[currentIndex];

  // Set text dynamically
  titleElement.textContent = activeMovie.title;
  descElement.textContent = activeMovie.description;

  // Set dynamic background panel style
  slideshowElement.style.backgroundImage = activeMovie.bgImage;

  // Increment index, looping back to 0 once we finish the list
  currentIndex = (currentIndex + 1) % topSciFiMovies.length;
}

// Fire immediately on load to replace the placeholder text
updateSlideshow();

// Trigger the transition function automatically every 5000 milliseconds (5 seconds)
setInterval(updateSlideshow, 5000);
