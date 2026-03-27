// ===== INIT AOS =====
AOS.init({ duration: 700, once: true, offset: 80 });

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
});

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// ===== DARK MODE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeToggle.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeToggle.innerHTML = next === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// ===== ACCORDION =====
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ===== TABS =====
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

// ===== WATER TRACKER =====
let waterCount = 0;
function buildGlasses() {
  const container = document.getElementById('waterGlasses');
  container.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const g = document.createElement('div');
    g.className = 'glass' + (i < waterCount ? ' filled' : '');
    container.appendChild(g);
  }
}
function updateWater(delta) {
  waterCount = Math.max(0, Math.min(8, waterCount + delta));
  document.getElementById('waterCount').textContent = waterCount;
  buildGlasses();
  updateScore();
}
buildGlasses();

// ===== MOOD TRACKER =====
let selectedMood = null;
function setMood(btn) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedMood = btn.dataset.mood;
  document.getElementById('moodDisplay').textContent = 'Mood: ' + selectedMood + ' logged!';
  updateScore();
}

// ===== EXERCISE TRACKER =====
function updateExercise() {
  const checked = document.querySelectorAll('.exercise-list input:checked').length;
  document.getElementById('exCount').textContent = checked;
  updateScore();
}

// ===== SLEEP TRACKER =====
function updateSleep(val) {
  const v = parseFloat(val);
  document.getElementById('sleepHours').textContent = v;
  const pct = (v / 12) * 100;
  document.getElementById('sleepFill').style.width = pct + '%';
  let msg = 'Try to get more rest.';
  if (v >= 7 && v <= 9) msg = 'Perfect sleep! Well done.';
  else if (v >= 6) msg = 'Almost there — aim for 7–9 hrs.';
  else if (v > 9) msg = 'Great rest! Consistency is key.';
  document.getElementById('sleepMsg').textContent = msg;
  updateScore();
}

// ===== WELLNESS SCORE =====
function updateScore() {
  const waterScore = (waterCount / 8) * 25;
  const moodScore = selectedMood ? 25 : 0;
  const exScore = Math.min(document.querySelectorAll('.exercise-list input:checked').length / 3, 1) * 25;
  const sleep = parseFloat(document.getElementById('sleepSlider').value);
  const sleepScore = (sleep >= 7 && sleep <= 9) ? 25 : (sleep >= 6 ? 15 : 5);
  const total = Math.round(waterScore + moodScore + exScore + sleepScore);
  document.getElementById('scoreNum').textContent = total;
  let msg = 'Keep going — every step counts!';
  if (total >= 80) msg = 'Amazing! You\'re thriving today.';
  else if (total >= 60) msg = 'Great progress! Keep it up.';
  else if (total >= 40) msg = 'Good start — keep building habits.';
  document.getElementById('scoreText').textContent = msg;
  drawChart(total);
}

// ===== CANVAS CHART =====
function drawChart(score) {
  const canvas = document.getElementById('wellnessChart');
  const ctx = canvas.getContext('2d');
  const cx = 60, cy = 60, r = 48, lw = 10;
  ctx.clearRect(0, 0, 120, 120);
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border') || '#f3e8ff';
  ctx.lineWidth = lw; ctx.stroke();
  const angle = (score / 100) * Math.PI * 2 - Math.PI / 2;
  const grad = ctx.createLinearGradient(0, 0, 120, 120);
  grad.addColorStop(0, '#16a34a'); grad.addColorStop(1, '#15803d');
  ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, angle);
  ctx.strokeStyle = grad; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke();
}
drawChart(0);

// ===== CAROUSEL =====
const slides = document.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');
let current = 0, autoSlide;

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function goTo(n) {
  slides[current].classList.remove('active');
  dotsContainer.children[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsContainer.children[current].classList.add('active');
}

document.getElementById('nextBtn').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
document.getElementById('prevBtn').addEventListener('click', () => { goTo(current - 1); resetAuto(); });

function resetAuto() { clearInterval(autoSlide); autoSlide = setInterval(() => goTo(current + 1), 5000); }
autoSlide = setInterval(() => goTo(current + 1), 5000);

// ===== BREATHING EXERCISE =====
let breathing = false, breatheInterval;
const circle = document.getElementById('breatheCircle');
const breatheText = document.getElementById('breatheText');
const breatheBtn = document.getElementById('breatheBtn');

breatheBtn.addEventListener('click', () => {
  if (breathing) {
    breathing = false;
    clearTimeout(breatheInterval);
    circle.className = 'breathe-circle';
    breatheText.textContent = 'Breathe';
    breatheBtn.textContent = 'Start Breathing Exercise';
  } else {
    breathing = true;
    breatheBtn.textContent = 'Stop Exercise';
    runBreath();
  }
});

function runBreath() {
  if (!breathing) return;
  breatheText.textContent = 'Inhale...';
  circle.classList.add('inhale'); circle.classList.remove('exhale');
  breatheInterval = setTimeout(() => {
    if (!breathing) return;
    breatheText.textContent = 'Hold...';
    breatheInterval = setTimeout(() => {
      if (!breathing) return;
      breatheText.textContent = 'Exhale...';
      circle.classList.remove('inhale'); circle.classList.add('exhale');
      breatheInterval = setTimeout(() => { if (breathing) runBreath(); }, 4000);
    }, 7000);
  }, 4000);
}

// ===== CHATBOT =====
const BOT_NAME = 'Bloom Assistant';

const knowledgeBase = [
  { keys: ['hello','hi','hey','hiya','howdy'], reply: "Hi there! 🌿 I'm Bloom, your wellness companion. How can I support you today?", quick: ['Fitness tips','Sleep advice','Stress help','Nutrition'] },
  { keys: ['bye','goodbye','see you','cya'], reply: "Take care of yourself! 🌸 Remember — small steps every day lead to big changes. Goodbye!", quick: [] },
  { keys: ['thank','thanks','thx'], reply: "You're so welcome! 💚 Is there anything else I can help you with?", quick: ['More tips','Mental health','Hormonal health'] },
  { keys: ['water','hydrat','drink'], reply: "💧 Aim for 8 glasses (about 2L) of water daily. Start your morning with a full glass before coffee, and keep a bottle at your desk. Herbal teas count too!", quick: ['Nutrition tips','Exercise tips'] },
  { keys: ['sleep','insomnia','rest','tired','fatigue'], reply: "😴 Women need 7–9 hours of quality sleep. Tips:\n• Keep a consistent bedtime\n• Avoid screens 1hr before bed\n• Keep your room cool & dark\n• Try magnesium-rich foods like almonds", quick: ['Stress help','Mental health'] },
  { keys: ['stress','anxious','anxiety','overwhelm','burnout'], reply: "🧘 Stress is real — here's what helps:\n• 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s\n• 10-min daily journaling\n• A short walk in nature\n• Setting firm boundaries at work", quick: ['Mindfulness','Sleep advice','Mental health'] },
  { keys: ['mindful','meditat','calm','peace','relax'], reply: "🌿 Mindfulness doesn't need to be complicated:\n• Start with just 5 minutes of deep breathing\n• Try a body scan before sleep\n• Practice mindful eating — no screens at meals\n• Apps like Insight Timer are free!", quick: ['Breathing exercise','Stress help'] },
  { keys: ['breath','breathing','breathe'], reply: "🌬️ Try box breathing right now:\n1. Inhale for 4 counts\n2. Hold for 4 counts\n3. Exhale for 4 counts\n4. Hold for 4 counts\nRepeat 4 times. You'll feel calmer instantly!", quick: ['Mindfulness','Stress help'] },
  { keys: ['exercise','workout','fitness','gym','yoga','walk','run'], reply: "🏃 Movement is medicine! Aim for:\n• 150 min moderate activity/week\n• Strength training 2–3x/week\n• Daily walks (8,000 steps is a great goal)\n• Yoga for flexibility & mental clarity\nFind what you enjoy — it's the best workout!", quick: ['Nutrition tips','Sleep advice'] },
  { keys: ['diet','eat','food','nutrition','meal','nutrient'], reply: "🥗 Nourish your body with:\n• Colorful fruits & vegetables daily\n• Iron-rich foods (spinach, lentils, red meat)\n• Calcium sources (dairy, tofu, broccoli)\n• Healthy fats (avocado, nuts, olive oil)\n• Limit processed sugar & ultra-processed foods", quick: ['Water intake','Exercise tips'] },
  { keys: ['weight','lose weight','bmi','fat'], reply: "💚 Focus on health, not just weight. Sustainable habits beat crash diets every time:\n• Eat whole foods, not less food\n• Build muscle with strength training\n• Prioritize sleep — poor sleep raises hunger hormones\n• Consult a registered dietitian for personalized guidance", quick: ['Nutrition tips','Exercise tips'] },
  { keys: ['period','menstrual','cycle','cramp','pms'], reply: "🌸 Your cycle is a vital sign! Tips:\n• Track your cycle to spot patterns\n• Iron-rich foods during menstruation\n• Heat pads help with cramps\n• Magnesium can ease PMS symptoms\n• See a doctor for very painful or irregular periods", quick: ['Hormonal health','PCOS info'] },
  { keys: ['pcos','polycystic'], reply: "💜 PCOS affects 1 in 10 women — you're not alone!\n• Low-glycemic diet reduces insulin spikes\n• Regular exercise improves sensitivity\n• Stress reduction lowers cortisol\n• Work with an endocrinologist for a tailored plan\n• Inositol supplements show promising results", quick: ['Nutrition tips','Hormonal health'] },
  { keys: ['menopause','hot flash','perimenopause'], reply: "🔥 Menopause is a transition, not an ending:\n• Calcium & Vitamin D protect bone density\n• Strength training preserves muscle mass\n• Cool, breathable clothing for hot flashes\n• HRT is an option — discuss with your doctor\n• Mindfulness helps with mood changes", quick: ['Sleep advice','Hormonal health'] },
  { keys: ['pregnan','trimester','baby','maternal'], reply: "🤱 Pregnancy wellness essentials:\n• Prenatal vitamins with folic acid from day one\n• Gentle exercise like prenatal yoga or walking\n• Stay hydrated — needs increase during pregnancy\n• Regular OB/GYN check-ins are vital\n• Mental health support matters too — ask for help!", quick: ['Nutrition tips','Mental health'] },
  { keys: ['mental health','depression','sad','mood','emotion','feel'], reply: "💚 Your mental health matters deeply:\n• Talk to someone you trust\n• Regular exercise is as effective as medication for mild depression\n• Limit social media if it affects your mood\n• Journaling helps process emotions\n• Please seek professional help if you're struggling — it's a sign of strength", quick: ['Stress help','Mindfulness','Sleep advice'] },
  { keys: ['hormone','hormonal','estrogen','progesterone','thyroid'], reply: "⚖️ Hormonal balance tips:\n• Reduce sugar & refined carbs\n• Prioritize sleep — hormones reset overnight\n• Manage stress (cortisol disrupts everything)\n• Eat enough healthy fats\n• Get bloodwork done annually to check levels", quick: ['PCOS info','Menopause','Nutrition tips'] },
  { keys: ['vitamin','supplement','iron','calcium','magnesium'], reply: "💊 Key nutrients for women:\n• Iron: especially important during menstruation\n• Calcium + Vitamin D: bone health\n• Magnesium: sleep, mood & muscle function\n• Omega-3: heart & brain health\n• Folate: essential if planning pregnancy\nAlways consult your doctor before starting supplements!", quick: ['Nutrition tips','Hormonal health'] },
  { keys: ['skin','hair','nail','beauty','glow'], reply: "✨ Glow from the inside out:\n• Hydration is your best skincare product\n• Collagen-boosting foods: berries, citrus, bone broth\n• Biotin supports hair & nail strength\n• Reduce sugar to minimize breakouts\n• Sleep is when your skin repairs itself!", quick: ['Nutrition tips','Water intake'] },
  { keys: ['heart','cardiovascular','blood pressure','cholesterol'], reply: "❤️ Heart health for women:\n• Cardio exercise 3–5x/week\n• Mediterranean diet is heart-protective\n• Manage stress — it directly impacts heart health\n• Don't smoke, limit alcohol\n• Get blood pressure & cholesterol checked annually", quick: ['Exercise tips','Nutrition tips'] },
  { keys: ['help','what can you do','options','topics'], reply: "🌿 I can help you with:\n• 💪 Fitness & exercise\n• 🥗 Nutrition & diet\n• 😴 Sleep improvement\n• 🧘 Stress & mindfulness\n• 🌸 Menstrual & hormonal health\n• 🤱 Pregnancy wellness\n• 💚 Mental health\n• 💊 Vitamins & supplements\n\nJust ask me anything!", quick: ['Fitness tips','Mental health','Hormonal health','Nutrition'] },
];

const quickReplyMap = {
  'Fitness tips': 'exercise',
  'Sleep advice': 'sleep',
  'Stress help': 'stress',
  'Nutrition': 'nutrition',
  'Nutrition tips': 'nutrition',
  'Exercise tips': 'exercise',
  'Mental health': 'mental health',
  'Hormonal health': 'hormone',
  'PCOS info': 'pcos',
  'Mindfulness': 'mindful',
  'Breathing exercise': 'breathing',
  'Water intake': 'water',
  'Menopause': 'menopause',
  'More tips': 'help',
};

let chatOpen = false;
let badgeDismissed = false;

function toggleChatbot() {
  chatOpen = !chatOpen;
  document.getElementById('chatbotWindow').classList.toggle('open', chatOpen);
  if (chatOpen) {
    document.getElementById('chatBadge').style.display = 'none';
    badgeDismissed = true;
    if (document.getElementById('chatMessages').children.length === 0) {
      setTimeout(() => botMessage("Hey! 👋 I'm Bloom, your personal wellness assistant. I'm here to help with fitness, nutrition, sleep, mental health, hormonal wellness and more.\n\nWhat can I help you with today?", ['Fitness tips','Sleep advice','Stress help','What can you do?']), 400);
    }
    setTimeout(() => document.getElementById('chatInput').focus(), 500);
  }
}

document.getElementById('chatbotToggle').addEventListener('click', toggleChatbot);

function botMessage(text, quickReplies = []) {
  const msgs = document.getElementById('chatMessages');

  // typing indicator
  const typing = document.createElement('div');
  typing.className = 'chat-msg bot typing-indicator';
  typing.innerHTML = '<span></span><span></span><span></span>';
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    msgs.removeChild(typing);
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    // convert \n to <br>
    div.innerHTML = text.replace(/\n/g, '<br>');
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    renderQuickReplies(quickReplies);
  }, 900);
}

function userMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  renderQuickReplies([]);
}

function renderQuickReplies(replies) {
  const qr = document.getElementById('quickReplies');
  qr.innerHTML = '';
  replies.forEach(r => {
    const btn = document.createElement('button');
    btn.className = 'qr-btn';
    btn.textContent = r;
    btn.onclick = () => {
      const mapped = quickReplyMap[r] || r;
      userMessage(r);
      processMessage(mapped);
    };
    qr.appendChild(btn);
  });
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  userMessage(msg);
  processMessage(msg.toLowerCase());
}

function processMessage(text) {
  const lower = text.toLowerCase();
  for (const entry of knowledgeBase) {
    if (entry.keys.some(k => lower.includes(k))) {
      botMessage(entry.reply, entry.quick);
      return;
    }
  }
  botMessage("I'm not sure about that one, but I'm always learning! 🌱\n\nTry asking me about fitness, nutrition, sleep, stress, hormonal health, or mental wellness.", ['Fitness tips','Sleep advice','Stress help','What can you do?']);
}

// Show badge after 3s to invite user
setTimeout(() => {
  if (!badgeDismissed) document.getElementById('chatBadge').style.display = 'flex';
}, 3000);

// ===== SCROLL TOP =====
document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const msg = document.getElementById('newsletterMsg');
  msg.textContent = '🌸 You\'re subscribed! Welcome to BloomWell.';
  e.target.reset();
  setTimeout(() => msg.textContent = '', 4000);
}

// ===== DAILY WELLNESS UPDATE =====

const dwData = {
  health: [
    { title: "Hydrate First Thing", text: "Drink a full glass of water before anything else in the morning. It kickstarts your metabolism and flushes overnight toxins. 💧", emoji: "💧" },
    { title: "Eat the Rainbow", text: "Aim for 5 different colored fruits or vegetables today. Each color provides unique antioxidants your body needs. 🌈", emoji: "🥗" },
    { title: "Move for 30 Minutes", text: "Even a brisk 30-minute walk lowers blood pressure, boosts mood, and improves insulin sensitivity. Every step counts! 🚶‍♀️", emoji: "🏃‍♀️" },
    { title: "Iron-Rich Meal Today", text: "Include spinach, lentils, or lean red meat in a meal today. Women lose iron monthly and deficiency causes fatigue. 🥬", emoji: "💪" },
    { title: "Stretch It Out", text: "Spend 10 minutes stretching today. It improves circulation, reduces muscle tension, and signals your nervous system to relax. 🧘", emoji: "🧘" },
    { title: "Limit Added Sugar", text: "Try to keep added sugar under 25g today. Excess sugar disrupts hormones, energy levels, and skin health. 🍬", emoji: "🍎" },
    { title: "Calcium Check", text: "Women need 1000mg of calcium daily. Have dairy, fortified plant milk, tofu, or broccoli today to protect your bones. 🦴", emoji: "🥛" },
    { title: "Omega-3 Boost", text: "Add walnuts, flaxseeds, or fatty fish to your meals today. Omega-3s reduce inflammation and support brain health. 🐟", emoji: "🧠" },
    { title: "Posture Reset", text: "Check your posture right now. Roll your shoulders back, lift your chin, and breathe deeply. Good posture reduces back pain and boosts confidence. 🪑", emoji: "✨" },
    { title: "Fiber Focus", text: "Aim for 25g of fiber today through whole grains, beans, and vegetables. Fiber feeds your gut microbiome and balances hormones. 🌾", emoji: "🌿" },
    { title: "Vitamin D Moment", text: "Spend 15 minutes in sunlight today. Vitamin D deficiency affects 40% of women and impacts mood, immunity, and bone health. ☀️", emoji: "☀️" },
    { title: "Mindful Eating", text: "Put your phone down during one meal today. Eating without distraction improves digestion and helps you recognize fullness cues. 🍽️", emoji: "🍽️" },
    { title: "Protein at Breakfast", text: "Start your day with protein — eggs, Greek yogurt, or nuts. It stabilizes blood sugar and keeps you full for hours. 🥚", emoji: "🥚" },
    { title: "Evening Walk", text: "A 20-minute walk after dinner lowers blood sugar by up to 30% and improves sleep quality. Try it tonight! 🌙", emoji: "🌙" },
  ],
  mental: [
    { title: "5-Minute Breathing", text: "Close your eyes and breathe in for 4 counts, hold for 4, out for 4. Repeat 5 times. This activates your parasympathetic nervous system instantly. 🌬️", emoji: "🌬️" },
    { title: "Gratitude Moment", text: "Write down 3 things you're grateful for right now. Research shows this rewires your brain toward positivity within weeks. 📝", emoji: "📝" },
    { title: "Digital Detox Hour", text: "Put your phone away for one hour today. Constant notifications keep your cortisol elevated — your brain needs real rest. 📵", emoji: "📵" },
    { title: "Say No Today", text: "Practice saying no to one thing that drains you. Boundaries are not selfish — they're essential for sustainable wellbeing. 🛡️", emoji: "💚" },
    { title: "Connect with Someone", text: "Send a voice note or call someone you care about. Social connection is one of the strongest predictors of mental health. 📞", emoji: "🤝" },
    { title: "Body Scan Meditation", text: "Lie down and slowly bring awareness from your toes to your head, releasing tension in each area. Takes just 10 minutes. 🧘‍♀️", emoji: "🧘‍♀️" },
    { title: "Journaling Prompt", text: "Write about this: 'What made me feel alive this week?' Reflection builds self-awareness and emotional resilience. ✍️", emoji: "✍️" },
    { title: "Celebrate a Small Win", text: "Acknowledge something you did well today, no matter how small. Self-recognition builds confidence and motivation. 🏆", emoji: "🏆" },
    { title: "Nature Therapy", text: "Spend 15 minutes outside — even sitting in a garden. Studies show nature reduces cortisol and improves focus significantly. 🌿", emoji: "🌿" },
    { title: "Limit News Intake", text: "Set a 15-minute limit on news consumption today. Doomscrolling elevates anxiety without improving your ability to act. 📰", emoji: "🧠" },
    { title: "Creative Expression", text: "Draw, doodle, cook something new, or rearrange a shelf. Creative activities reduce stress hormones and boost dopamine. 🎨", emoji: "🎨" },
    { title: "Affirmation Practice", text: "Say out loud: 'I am capable, I am worthy, I am enough.' Repeat 3 times. Affirmations reshape neural pathways over time. 💫", emoji: "💫" },
    { title: "Rest Without Guilt", text: "Rest is productive. Your body repairs, consolidates memories, and resets hormones during downtime. Schedule it intentionally. 😌", emoji: "😌" },
    { title: "Laugh Today", text: "Watch something funny or call a friend who makes you laugh. Laughter lowers cortisol, boosts immunity, and is genuinely healing. 😂", emoji: "😂" },
  ],
  hormonal: [
    { title: "Track Your Cycle", text: "Use an app or journal to log your cycle today. Understanding your 4 phases helps you work with your body, not against it. 📅", emoji: "🌸" },
    { title: "Reduce Plastic Exposure", text: "Avoid heating food in plastic containers. BPA and phthalates are endocrine disruptors that mimic estrogen in the body. ♻️", emoji: "♻️" },
    { title: "Seed Cycling Tip", text: "In the first half of your cycle, eat flaxseeds & pumpkin seeds. In the second half, try sesame & sunflower seeds to support hormone balance. 🌻", emoji: "🌻" },
    { title: "PCOS Awareness", text: "1 in 10 women has PCOS. Symptoms include irregular periods, acne, and weight changes. A low-glycemic diet and exercise are first-line treatments. 💜", emoji: "💜" },
    { title: "Reduce Caffeine Today", text: "High caffeine intake can worsen PMS and disrupt estrogen metabolism. Try swapping one coffee for green tea or herbal tea today. ☕", emoji: "🍵" },
    { title: "Magnesium for Hormones", text: "Magnesium helps regulate cortisol, supports progesterone, and eases PMS cramps. Find it in dark chocolate, nuts, and leafy greens. 🍫", emoji: "🍫" },
    { title: "Thyroid Check Reminder", text: "Thyroid disorders affect women 5–8x more than men. If you feel constantly tired, cold, or have hair loss — ask your doctor for a TSH test. 🩺", emoji: "🩺" },
    { title: "Estrogen & Fiber", text: "Fiber helps your body eliminate excess estrogen through digestion. Low fiber diets are linked to estrogen dominance. Eat your greens! 🥦", emoji: "🥦" },
    { title: "Stress & Hormones", text: "Chronic stress raises cortisol, which suppresses progesterone and disrupts your cycle. Managing stress IS hormonal healthcare. 🧘", emoji: "🧘" },
    { title: "Pregnancy Nutrition", text: "If pregnant or planning to be, start folic acid (400mcg/day) now. It prevents neural tube defects in the first weeks of pregnancy. 🤱", emoji: "🤱" },
    { title: "Menopause & Bone Health", text: "Estrogen protects bones. After menopause, bone loss accelerates. Strength training and calcium intake become even more critical. 🦴", emoji: "🦴" },
    { title: "Endometriosis Awareness", text: "Painful periods are NOT normal. Endometriosis affects 1 in 10 women and is often misdiagnosed for years. Advocate for yourself. 🎗️", emoji: "🎗️" },
    { title: "Sleep & Hormones", text: "Poor sleep disrupts leptin, ghrelin, insulin, and cortisol — all at once. 7–9 hours isn't a luxury, it's hormonal medicine. 😴", emoji: "😴" },
    { title: "Gut-Hormone Connection", text: "Your gut microbiome metabolizes estrogen. A diverse, fiber-rich diet supports healthy estrogen levels and reduces PMS symptoms. 🌱", emoji: "🌱" },
  ],
  quotes: [
    { text: "She remembered who she was and the game changed.", author: "— Lalah Delia" },
    { text: "Your body is not an ornament. It is the vehicle to your dreams.", author: "— Taryn Brumfitt" },
    { text: "Taking care of yourself is the most powerful way to begin to take care of others.", author: "— Bryant McGill" },
    { text: "You are allowed to be both a masterpiece and a work in progress simultaneously.", author: "— Sophia Bush" },
    { text: "Wellness is not a destination. It's a way of living.", author: "— BloomWell" },
    { text: "The most courageous act is still to think for yourself. Aloud.", author: "— Coco Chanel" },
    { text: "I am not afraid of storms, for I am learning how to sail my ship.", author: "— Louisa May Alcott" },
    { text: "You yourself, as much as anybody in the entire universe, deserve your love and affection.", author: "— Buddha" },
    { text: "Nourishing yourself in a way that helps you blossom in the direction you want to go is attainable.", author: "— Deborah Day" },
    { text: "To love oneself is the beginning of a lifelong romance.", author: "— Oscar Wilde" },
    { text: "She is clothed in strength and dignity, and she laughs without fear of the future.", author: "— Proverbs 31:25" },
    { text: "The secret of getting ahead is getting started.", author: "— Mark Twain" },
    { text: "You have been assigned this mountain to show others it can be moved.", author: "— Mel Robbins" },
    { text: "Rest when you're weary. Refresh and renew yourself, your body, your mind, your spirit.", author: "— Ralph Marston" },
  ],
};

// ===== DW STATE =====
const DW_KEY = 'bloomwell_dw';

function getDWState() {
  try { return JSON.parse(localStorage.getItem(DW_KEY)) || {}; } catch { return {}; }
}

function saveDWState(state) {
  localStorage.setItem(DW_KEY, JSON.stringify(state));
}

function getIndexForToday(arr, category) {
  const state = getDWState();
  const today = new Date().toDateString();

  // If same day, use stored index; else pick new one avoiding last
  if (state[category] && state[category].date === today) {
    return state[category].index;
  }

  const lastIndex = state[category] ? state[category].index : -1;
  let newIndex;
  do { newIndex = Math.floor(Math.random() * arr.length); }
  while (newIndex === lastIndex && arr.length > 1);

  state[category] = { date: today, index: newIndex };
  saveDWState(state);
  return newIndex;
}

function getNextIndex(arr, category) {
  const state = getDWState();
  const current = state[category] ? state[category].index : 0;
  const next = (current + 1) % arr.length;
  state[category] = { date: new Date().toDateString(), index: next };
  saveDWState(state);
  return next;
}

// ===== DW RENDER =====
function animateCard(cardId) {
  const card = document.getElementById(cardId);
  card.classList.remove('dw-fade');
  void card.offsetWidth; // reflow
  card.classList.add('dw-fade');
}

function renderHealth(index) {
  const d = dwData.health[index];
  document.getElementById('healthTitle').textContent = d.emoji + ' ' + d.title;
  document.getElementById('healthText').textContent = d.text;
  animateCard('cardHealth');
}

function renderMental(index) {
  const d = dwData.mental[index];
  document.getElementById('mentalTitle').textContent = d.emoji + ' ' + d.title;
  document.getElementById('mentalText').textContent = d.text;
  animateCard('cardMental');
}

function renderHormonal(index) {
  const d = dwData.hormonal[index];
  document.getElementById('hormonalTitle').textContent = d.emoji + ' ' + d.title;
  document.getElementById('hormonalText').textContent = d.text;
  animateCard('cardHormonal');
}

function renderQuote(index) {
  const d = dwData.quotes[index];
  document.getElementById('quoteText').textContent = '"' + d.text + '"';
  document.getElementById('quoteAuthor').textContent = d.author;
  animateCard('cardQuote');
}

function refreshCard(category) {
  if (category === 'health') renderHealth(getNextIndex(dwData.health, 'health'));
  else if (category === 'mental') renderMental(getNextIndex(dwData.mental, 'mental'));
  else if (category === 'hormonal') renderHormonal(getNextIndex(dwData.hormonal, 'hormonal'));
  else if (category === 'quote') renderQuote(getNextIndex(dwData.quotes, 'quote'));
  updateViewedCount();
}

function refreshAll() {
  renderHealth(getNextIndex(dwData.health, 'health'));
  renderMental(getNextIndex(dwData.mental, 'mental'));
  renderHormonal(getNextIndex(dwData.hormonal, 'hormonal'));
  renderQuote(getNextIndex(dwData.quotes, 'quote'));
  updateViewedCount();
}

function updateViewedCount() {
  const state = getDWState();
  const count = (state.viewedCount || 0) + 1;
  state.viewedCount = count;
  saveDWState(state);
  const el = document.getElementById('dwViewed');
  if (el) el.textContent = '🌿 ' + count + ' tips explored today';
}

function initDailyWellness() {
  // Date display
  const dateEl = document.getElementById('dwDate');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }

  // Streak
  const state = getDWState();
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  let streak = state.streak || 0;
  if (state.lastVisit === yesterday) streak++;
  else if (state.lastVisit !== today) streak = 1;
  state.lastVisit = today;
  state.streak = streak;
  saveDWState(state);

  const streakEl = document.getElementById('dwStreak');
  if (streakEl && streak > 0) streakEl.textContent = '🔥 ' + streak + '-day streak';

  // Viewed count
  const viewedEl = document.getElementById('dwViewed');
  if (viewedEl && state.viewedCount) viewedEl.textContent = '🌿 ' + state.viewedCount + ' tips explored today';

  // Render today's content
  renderHealth(getIndexForToday(dwData.health, 'health'));
  renderMental(getIndexForToday(dwData.mental, 'mental'));
  renderHormonal(getIndexForToday(dwData.hormonal, 'hormonal'));
  renderQuote(getIndexForToday(dwData.quotes, 'quote'));
}

initDailyWellness();

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (hero) hero.style.transform = `translateY(${window.scrollY * 0.08}px)`;
});
