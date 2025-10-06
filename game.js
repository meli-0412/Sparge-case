// Potion Mixer Mini-game - CLEAN VERSION
const ingredients = [
  { name: 'Mandrake', type: 'rare', symbol: '🌿' },
  { name: 'Phoenix Feather', type: 'rare', symbol: '🪶' },
  { name: 'Crystal Water', type: 'rare', symbol: '💧' },
  { name: 'Mushroom', type: 'common', symbol: '🍄' },
  { name: 'Herb', type: 'common', symbol: '🌱' },
  { name: 'Berry', type: 'common', symbol: '🍇' },
  { name: "Monkey Tail", type: "rare", symbol: "🐒" },
  { name: "Red Ants", type: "common", symbol: "🐜" },
  { name: "Green Hippo", type: "rare", symbol: "🦛" },
  { name: "Lake Water", type: "common", symbol: "🌊" },
  { name: "Purple Witch Toenails", type: "rare", symbol: "🦶" },
  { name: "Unicorn's Puke", type: "rare", symbol: "🦄" }
];

let selectedIngredients = [];
let sacrifices = [];
let energy = 3;
let gameState = 'playing';

function renderIngredients() {
  const container = document.getElementById('ingredients');
  if (!container) {
    console.error('Ingredients container not found!');
    return;
  }
  
  container.innerHTML = '';
  container.style.display = 'block';
  
  const maxReached = selectedIngredients.length >= 5;
  
  ingredients.forEach((ing, idx) => {
    const btn = document.createElement('button');
    btn.disabled = selectedIngredients.includes(idx) || gameState !== 'playing' || maxReached;
    btn.onclick = () => selectIngredient(idx);
    btn.innerHTML = `${ing.symbol} <span style='font-family:Comic Sans MS,Comic Sans,Chalkboard SE,Segoe UI,Arial,sans-serif;font-size:2em;margin:0 2px;'>${ing.name}</span>`;
    btn.classList.add('ingredient-btn');
    btn.style.margin = '5px';
    btn.style.padding = '10px';
    btn.style.fontSize = '1.2em';
    container.appendChild(btn);
  });
}

function renderSacrifice() {
  const container = document.getElementById('sacrifice');
  if (!container) return;
  container.innerHTML = '';
  container.style.display = 'block';
  
  const rareSelected = selectedIngredients.some(idx => ingredients[idx].type === 'rare');
  
  if (rareSelected) {
    const common = ingredients.filter((ing, idx) => ing.type === 'common' && !sacrifices.includes(idx));
    common.forEach((ing) => {
      const btn = document.createElement('button');
      btn.innerText = `Sacrifice ${ing.symbol} ${ing.name}`;
      btn.onclick = (e) => {
        e.stopPropagation();
        sacrificeIngredient(ingredients.findIndex(i => i.name === ing.name));
      };
      btn.classList.add('sacrifice-btn');
      btn.style.margin = '5px';
      btn.style.padding = '8px';
      container.appendChild(btn);
    });
    
    if (energy > 0) {
      const btn = document.createElement('button');
      btn.innerText = `Sacrifice 1 Energy ⚡️ (left: ${energy})`;
      btn.onclick = () => sacrificeEnergy();
      btn.style.margin = '5px';
      btn.style.padding = '8px';
      container.appendChild(btn);
    }
  }
}

function selectIngredient(idx) {
  if (selectedIngredients.length < 5 && !document.getElementById('potion-ready-text')) {
    selectedIngredients.push(idx);
    
    if (selectedIngredients.length === 5) {
      document.getElementById('ingredients').style.display = 'none';
      document.getElementById('sacrifice').style.display = 'none';
      setTimeout(showPotionMaker, 200);
    } else {
      renderIngredients();
      renderSacrifice();
      
      // Show hint when 3 ingredients are selected
      if (selectedIngredients.length === 3) {
        showHint();
      } else {
        hideHint();
      }
    }
  }
}

function showHint() {
  const recipes = [
    ['Mandrake', 'Berry', 'Herb', 'Phoenix Feather', 'Crystal Water'],
    ['Mushroom', 'Berry', 'Herb', 'Mandrake', 'Crystal Water'],
    ["Monkey Tail", "Red Ants", "Green Hippo", "Lake Water", "Purple Witch Toenails"],
    ["Unicorn's Puke", "Crystal Water", "Berry", "Phoenix Feather", "Herb"],
    ["Purple Witch Toenails", "Mandrake", "Herb", "Phoenix Feather", "Berry"],
    ["Lake Water", "Crystal Water", "Berry", "Herb", "Mushroom"],
    ["Monkey Tail", "Berry", "Herb", "Phoenix Feather", "Mushroom"],
    ["Red Ants", "Berry", "Herb", "Mandrake", "Green Hippo"]
  ];
  
  let bestMatch = 0;
  let selectedNames = selectedIngredients.map(idx => ingredients[idx].name);
  
  recipes.forEach(recipe => {
    let match = 0;
    for (let i = 0; i < 3; i++) {
      if (recipe[i] === selectedNames[i]) match++;
    }
    if (match > bestMatch) bestMatch = match;
  });
  
  let hint = document.getElementById('hint-text');
  if (!hint) {
    hint = document.createElement('div');
    hint.id = 'hint-text';
    hint.style.textAlign = 'center';
    hint.style.fontSize = '2em';
    hint.style.fontWeight = 'bold';
    hint.style.color = '#fff';
    hint.style.textShadow = '1px 1px 8px #1565c0';
    hint.style.marginTop = '20px';
    document.body.appendChild(hint);
  }
  hint.innerText = `Hint: ${bestMatch} out of 3 ingredients are correct so far!`;
  hint.style.display = 'block';
}

function hideHint() {
  let hint = document.getElementById('hint-text');
  if (hint) hint.style.display = 'none';
}

function showPotionMaker() {
  document.getElementById('status').style.display = 'none';
  document.getElementById('ingredients').style.display = 'none';
  document.getElementById('sacrifice').style.display = 'none';
  document.getElementById('mix').style.display = 'none';
  document.getElementById('reset').style.display = 'none';

  const picked = selectedIngredients.map(idx => ingredients[idx].name);
  let endingText = '';
  let imgUrl = '';

  const recipes = [
    {
      names: ['Mandrake', 'Berry', 'Herb', 'Phoenix Feather', 'Crystal Water'],
      text: '✨ Good Ending! Your potion sparkles with magic!',
      img: 'https://cdn.pixabay.com/photo/2016/03/31/20/37/potion-1291093_1280.png'
    },
    {
      names: ['Mushroom', 'Berry', 'Herb', 'Mandrake', 'Crystal Water'],
      text: '💀 Bad Ending! The potion explodes in your face!',
      img: 'https://cdn.pixabay.com/photo/2017/01/31/13/14/potion-2025725_1280.png'
    },
    {
      names: ["Monkey Tail", "Red Ants", "Green Hippo", "Lake Water", "Purple Witch Toenails"],
      text: '🦛 CHAOS! The potion turns everything into hippos!',
      img: 'https://cdn.pixabay.com/photo/2017/01/31/13/14/potion-2025725_1280.png'
    },
    {
      names: ["Unicorn's Puke", "Crystal Water", "Berry", "Phoenix Feather", "Herb"],
      text: '🦄 Unicorn Ending! Rainbows fill the sky!',
      img: 'https://cdn.pixabay.com/photo/2014/12/21/23/50/potion-579432_1280.png'
    },
    {
      names: ["Purple Witch Toenails", "Mandrake", "Herb", "Phoenix Feather", "Berry"],
      text: '🧙‍♀️ Witch Ending! You gain magical powers!',
      img: 'https://cdn.pixabay.com/photo/2016/03/31/20/37/potion-1291093_1280.png'
    },
    {
      names: ["Lake Water", "Crystal Water", "Berry", "Herb", "Mushroom"],
      text: '🌊 Lake Ending! The world floods and fish rule!',
      img: 'https://cdn.pixabay.com/photo/2014/12/21/23/50/potion-579432_1280.png'
    },
    {
      names: ["Monkey Tail", "Berry", "Herb", "Phoenix Feather", "Mushroom"],
      text: '🐒 Monkey Ending! You swing from trees!',
      img: 'https://cdn.pixabay.com/photo/2017/01/31/13/14/potion-2025725_1280.png'
    },
    {
      names: ["Red Ants", "Berry", "Herb", "Mandrake", "Green Hippo"],
      text: '🐜 Ants Ending! You shrink and join the ant colony!',
      img: 'https://cdn.pixabay.com/photo/2014/12/21/23/50/potion-579432_1280.png'
    }
  ];

  let found = recipes.find(r => r.names.every((name, i) => picked[i] === name));
  if (found) {
    endingText = found.text;
    imgUrl = found.img;
  } else {
    endingText = '🤔 Mysterious Ending! Something unexpected happens... ' ;
    imgUrl = 'https://cdn.pixabay.com/photo/2014/12/21/23/50/potion-579432_1280.png';
  }

  hideHint();

  let readyText = document.getElementById('potion-ready-text');
  if (!readyText) {
    readyText = document.createElement('div');
    readyText.id = 'potion-ready-text';
    document.body.appendChild(readyText);
  }
  
  readyText.innerText = endingText;
  readyText.style.textAlign = 'center';
  readyText.style.fontSize = '3em';
  readyText.style.fontWeight = 'bold';
  readyText.style.color = '#fff';
  readyText.style.textShadow = '2px 2px 12px #1565c0';
  readyText.style.marginTop = '40px';
  readyText.style.display = 'block';

  let img = document.getElementById('potion-maker-img');
  if (!img) {
    img = document.createElement('img');
    img.id = 'potion-maker-img';
    document.body.appendChild(img);
  }
  
  img.src = imgUrl;
  img.alt = 'Potion Ending';
  img.style.display = 'block';
  img.style.margin = '40px auto';
  img.style.maxWidth = '600px';
  img.style.width = '100%';
  img.style.borderRadius = '32px';
}

function sacrificeIngredient(idx) {
  sacrifices.push(idx);
  renderSacrifice();
}

function sacrificeEnergy() {
  energy--;
  renderSacrifice();
}

function renderStatus() {
  const status = document.getElementById('status');
  if (!status) return;
  
  if (gameState === 'win') {
    status.innerText = '🎉 Perfect potion! You win!';
  } else if (gameState === 'lose') {
    status.innerText = '💥 Potion failed! Try again.';
  } else {
    status.innerText = `Selected: ${selectedIngredients.map(idx => ingredients[idx].symbol).join(' ')} | Sacrifices: ${sacrifices.map(idx => ingredients[idx].symbol).join(' ')} | Energy: ${energy}`;
  }
}

function checkPotion() {
  const rareCount = selectedIngredients.filter(idx => ingredients[idx].type === 'rare').length;
  const commonSacrificed = sacrifices.filter(idx => ingredients[idx].type === 'common').length;
  
  if (rareCount >= 2 && (commonSacrificed >= 1 || energy < 3)) {
    gameState = 'win';
  } else if (selectedIngredients.length >= 3) {
    gameState = 'lose';
  }
  renderStatus();
}

function renderMixButton() {
  const btn = document.getElementById('mix');
  if (!btn) return;
  btn.disabled = gameState !== 'playing';
  btn.onclick = () => {
    checkPotion();
    renderIngredients();
    renderSacrifice();
  };
}

function resetGame() {
  selectedIngredients = [];
  sacrifices = [];
  energy = 3;
  gameState = 'playing';
  
  const ingredientsDiv = document.getElementById('ingredients');
  if (ingredientsDiv) {
    ingredientsDiv.style.display = '';
    ingredientsDiv.innerHTML = '';
  }
  const sacrificeDiv = document.getElementById('sacrifice');
  if (sacrificeDiv) {
    sacrificeDiv.style.display = '';
    sacrificeDiv.innerHTML = '';
  }
  const statusDiv = document.getElementById('status');
  if (statusDiv) statusDiv.style.display = '';
  const mixBtn = document.getElementById('mix');
  if (mixBtn) mixBtn.style.display = '';
  const resetBtn = document.getElementById('reset');
  if (resetBtn) resetBtn.style.display = '';
  
  const readyText = document.getElementById('potion-ready-text');
  if (readyText) readyText.style.display = 'none';
  
  const img = document.getElementById('potion-maker-img');
  if (img) img.style.display = 'none';
  
  renderIngredients();
  renderSacrifice();
  renderStatus();
  hideHint();
}

window.onload = function() {
  console.log('Game loaded!');
  renderIngredients();
  renderSacrifice();
  renderStatus();
  renderMixButton();
  
  const resetBtn = document.getElementById('reset');
  if (resetBtn) resetBtn.onclick = resetGame;
};