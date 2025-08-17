// QUIZ DATA (AI & ML)
const quizData = [
  {
    question: "Which of the following is NOT a type of Machine Learning?",
    options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Sequential Learning"],
    answer: "Sequential Learning"
  },
  {
    question: "In Supervised Learning, the algorithm is trained using…",
    options: ["Data without labels", "Data with input-output pairs", "Random numbers", "Only reward signals"],
    answer: "Data with input-output pairs"
  },
  {
    question: "Which algorithm is commonly used for classification problems?",
    options: ["K-Means Clustering", "Decision Tree", "Principal Component Analysis (PCA)", "Apriori Algorithm"],
    answer: "Decision Tree"
  },
  {
    question: "What does 'overfitting' in Machine Learning mean?",
    options: [
      "Model performs well on training data but poorly on new data",
      "Model performs poorly on both training and testing data",
      "Model ignores irrelevant features",
      "Model generalizes well to unseen data"
    ],
    answer: "Model performs well on training data but poorly on new data"
  },
  {
    question: "Which library is most commonly used for Deep Learning in Python?",
    options: ["NumPy", "Matplotlib", "TensorFlow", "Pandas"],
    answer: "TensorFlow"
  }
];

function loadQuiz() {
  const quizDiv = document.getElementById("quiz");
  quizDiv.innerHTML = ""; // Clear old content
  quizData.forEach((q, index) => {
    let questionHTML = `<p>${index + 1}. ${q.question}</p>`;
    q.options.forEach(opt => {
      questionHTML += `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label><br>`;
    });
    quizDiv.innerHTML += questionHTML + "<br>";
  });
}

function submitQuiz() {
  let score = 0;
  quizData.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && selected.value === q.answer) {
      score++;
    }
  });
  document.getElementById("result").innerText = `✅ You scored ${score}/${quizData.length}`;
}

loadQuiz();
// API FETCH - Random Joke
function fetchJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      document.getElementById("joke").innerText = data.setup + " - " + data.punchline;
    })
    .catch(error => {
      document.getElementById("joke").innerText = "⚠ Unable to fetch joke. Check your internet.";
      console.error(error);
    });
}
