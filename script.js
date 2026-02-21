const jokes = {
  tech: [
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "There are 10 types of people in the world: those who understand binary and those who don’t.",
    "I told my computer I needed a break, and it said 'No problem, I’ll go to sleep.'"
  ],
  dad: [
    "I’m reading a book on anti-gravity. It’s impossible to put down!",
    "Why don’t skeletons fight each other? They don’t have the guts.",
    "I used to play piano by ear, but now I use my hands."
  ],
  student: [
    "Why was the math book sad? It had too many problems.",
    "Teacher: 'Why are you late?' Student: 'Because of the sign.' Teacher: 'What sign?' Student: 'School ahead, go slow!'",
    "Exams are like girlfriends—you can’t guess how long they’ll last, but they always stress you out."
  ]
};

// Handle name input
document.getElementById("startBtn").addEventListener("click", () => {
  const name = document.getElementById("username").value.trim();
  if (name) {
    document.getElementById("nameContainer").classList.add("hidden");
    document.getElementById("jokeContainer").classList.remove("hidden");
    document.getElementById("welcomeMessage").innerText = `Hello, ${name}! Ready for some laughs?`;
  } else {
    alert("Please enter your name first!");
  }
});

// Handle joke button
document.getElementById("jokeBtn").addEventListener("click", getJoke);

function getJoke() {
  const category = document.getElementById("category").value;
  const categoryJokes = jokes[category];
  const randomIndex = Math.floor(Math.random() * categoryJokes.length);
  
  const jokeElement = document.getElementById("joke");
  jokeElement.style.opacity = 0; // fade out
  setTimeout(() => {
    jokeElement.innerText = categoryJokes[randomIndex];
    jokeElement.style.opacity = 1; // fade in
  }, 300);
}