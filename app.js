// Animal Chat Box - simple local chatbot and quiz
const animals = [
  { name: 'elephant', facts: [
    'Elephants are the largest land animals on Earth.',
    'African elephants can use their trunks to drink, touch, and pick up objects.'
  ], questions:[{q:'Which sense is especially strong in elephants?', choices:['Taste','Smell','Hearing','Vision'], a:'Smell'}]},
  { name: 'dolphin', facts: [
    'Dolphins are highly intelligent marine mammals found in oceans around the world.',
    'They use echolocation to find food and navigate under water.'
  ], questions:[{q:'What do dolphins use to locate objects?', choices:['Echolocation','Infrared vision','Magnetoreception','Sonar plants'], a:'Echolocation'}]},
  { name: 'owl', facts: [
    'Owls are nocturnal birds with excellent night vision and silent flight.',
    'They can rotate their heads up to 270 degrees without moving their body.'
  ], questions:[{q:'When are most owls active?', choices:['Daytime','Nighttime','Twilight only','All day'], a:'Nighttime'}]},
  { name: 'panda', facts: [
    'Giant pandas live in the bamboo forests of China and eat mostly bamboo.',
    'Pandas have a special thumb-like bone to help them grasp bamboo.'
  ], questions:[{q:'What is the main food of giant pandas?', choices:['Fish','Bamboo','Seeds','Fruit'], a:'Bamboo'}]},
  { name: 'penguin', facts: [
    'Penguins are flightless birds adapted to cold ocean life, especially in the Southern Hemisphere.',
    'They swim with their wings acting like flippers.'
  ], questions:[{q:'Where do most penguins live?', choices:['Arctic','Antarctic','Desert','Forest'], a:'Antarctic'}]},
  { name: 'tiger', facts: [
    'Tigers are powerful big cats native to Asia.',
    'Each tiger has a unique pattern of stripes, like a fingerprint.'
  ], questions:[{q:'Which continent are tigers native to?', choices:['Africa','Asia','Europe','South America'], a:'Asia'}]}
];

const chatEl = document.getElementById('chat');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('send');
const teachBtn = document.getElementById('teach');
const quizBtn = document.getElementById('quiz');

let mode = 'chat';
let currentAnswer = null;

function appendMessage(who, html){
  const m = document.createElement('div');
  m.className = 'message ' + (who === 'user' ? 'user' : 'bot');
  const b = document.createElement('div');
  b.className = 'bubble';
  b.innerHTML = html;
  m.appendChild(b);
  chatEl.appendChild(m);
  chatEl.scrollTop = chatEl.scrollHeight;
}

function respondTo(text){
  const t = text.toLowerCase();
  // If currently in quiz and an expected answer exists
  if(mode === 'quiz' && currentAnswer){
    const given = text.trim();
    if(given.toLowerCase() === currentAnswer.toLowerCase()){
      appendMessage('bot', 'Correct! 🎉');
    } else {
      appendMessage('bot', `Not quite — the right answer was <strong>${currentAnswer}</strong>.`);
    }
    mode = 'chat';
    currentAnswer = null;
    return;
  }

  // detect animal name
  for(const a of animals){
    if(t.includes(a.name)){
      const fact = a.facts[Math.floor(Math.random()*a.facts.length)];
      appendMessage('bot', `<strong>${capitalize(a.name)}</strong>: ${fact}`);
      return;
    }
  }

  // help and teaching keywords
  if(t.includes('teach') || t.includes('learn') || t.includes('tell me')){
    appendMessage('bot', 'Tell me which animal you want to learn about (e.g. "elephant", "dolphin").');
    return;
  }

  if(t.includes('hi') || t.includes('hello')){
    appendMessage('bot', 'Hi! I can share facts about animals. Try asking "Tell me about elephants" or press "Quiz me".');
    return;
  }

  appendMessage('bot', "I don't have a specific fact for that. Try asking about an animal by name or press 'Teach me' or 'Quiz me'.");
}

function startQuiz(){
  const a = animals[Math.floor(Math.random()*animals.length)];
  const q = a.questions[Math.floor(Math.random()*a.questions.length)];
  const choicesHtml = q.choices.map(c=>`<span class="choice" onclick="chooseAnswer('${escapeHtml(c)}')">${escapeHtml(c)}</span>`).join('');
  appendMessage('bot', `<strong>Quiz:</strong> ${escapeHtml(q.q)}<br/>${choicesHtml}<br/><small>Or type your answer in the input.</small>`);
  mode = 'quiz';
  currentAnswer = q.a;
}

function chooseAnswer(choice){
  appendMessage('user', escapeHtml(choice));
  respondTo(choice);
}

function escapeHtml(s){
  return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function capitalize(s){return s.charAt(0).toUpperCase()+s.slice(1)}

sendBtn.addEventListener('click', ()=>{
  const v = inputEl.value.trim();
  if(!v) return;
  appendMessage('user', escapeHtml(v));
  inputEl.value = '';
  respondTo(v);
});

teachBtn.addEventListener('click', ()=>{
  appendMessage('bot', 'Which animal would you like to learn about? Type its name and press Send.');
});

quizBtn.addEventListener('click', ()=>{ startQuiz(); });

inputEl.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ sendBtn.click(); } });

// seed a welcome message
appendMessage('bot', 'Welcome to the globe-trotting animal chat box! Ask about creatures from every continent, or press "Teach me" to begin learning.');
