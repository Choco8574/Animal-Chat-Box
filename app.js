// Animal Chat Box - simple local chatbot and quiz
const animals = [
  { name: 'elephant', facts: [
    'Elephants are the largest land animals on Earth.',
    'They have excellent memory and strong social bonds.'
  ], questions:[{q:'Which sense is especially strong in elephants?', choices:['Taste','Smell','Hearing','Vision'], a:'Smell'}]},
  { name: 'dolphin', facts: [
    'Dolphins are highly intelligent marine mammals.',
    'They use echolocation to find food and navigate.'
  ], questions:[{q:'What do dolphins use to locate objects?', choices:['Echolocation','Infrared vision','Magnetoreception','Sonar plants'], a:'Echolocation'}]},
  { name: 'owl', facts: [
    'Owls are nocturnal birds with excellent night vision.',
    'They can rotate their heads up to 270 degrees.'
  ], questions:[{q:'When are most owls active?', choices:['Daytime','Nighttime','Twilight only','All day'], a:'Nighttime'}]},
  { name: 'bee', facts: [
    'Bees pollinate many of the crops we eat.',
    'Honey bees communicate by dancing.'
  ], questions:[{q:'What do bees collect from flowers?', choices:['Nectar','Leaves','Seeds','Soil'], a:'Nectar'}]},
  { name: 'kangaroo', facts: [
    'Kangaroos are marsupials native to Australia.',
    'Females carry babies in a pouch called a marsupium.'
  ], questions:[{q:'Where are kangaroos native to?', choices:['Africa','Australia','Asia','Europe'], a:'Australia'}]}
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
appendMessage('bot', 'Hello — I am Animal Chat. Ask about animals or press "Teach me" or "Quiz me".');  
          