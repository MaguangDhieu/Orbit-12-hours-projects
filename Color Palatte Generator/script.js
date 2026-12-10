const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container');

generateBtn.addEventListener('click', generatePalette);
paletteContainer.addEventListener('click', handlePaletteClick);

const copyFeedbackTimers = new WeakMap();

async function handlePaletteClick(event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const clickedTarget = event.target;
  const colorBox = clickedTarget.closest('.color-box');
  const clickedCopyButton = clickedTarget.closest('.copy-btn');
  const clickedColor = clickedTarget.closest('.color');

  if (!colorBox || (!clickedCopyButton && !clickedColor)) {
    return;
  }

  const hexValue = colorBox.querySelector('.hex-value')?.textContent.trim();
  const copyButton = colorBox.querySelector('.copy-btn');

  if (!hexValue || !copyButton) {
    console.error('Unable to copy color: the color value or copy button is missing.');
    return;
  }

  try {
    await navigator.clipboard.writeText(hexValue);
    showCopyFeedback(copyButton);
  } catch (error) {
    console.error('Failed to copy color to clipboard:', error);
    alert('Unable to copy the color. Please try again.');
  }
}

function showCopyFeedback(copyButton) {
  copyButton.classList.remove('far', 'fa-copy');
  copyButton.classList.add('fas', 'fa-check');
  copyButton.style.color = '#48bb78';

  const previousTimer = copyFeedbackTimers.get(copyButton);
  if (previousTimer) {
    clearTimeout(previousTimer);
  }

  const timer = setTimeout(() => {
    copyButton.classList.remove('fas', 'fa-check');
    copyButton.classList.add('far', 'fa-copy');
    copyButton.style.color = '';
    copyFeedbackTimers.delete(copyButton);
  }, 1500);

  copyFeedbackTimers.set(copyButton, timer);
}

function generatePalette() {
   const colors = [];
   for (let i = 0; i < 5; i++) {
     colors.push(getRandomColor());
   }
   updatePalette(colors);
}

function getRandomColor() {
   const letters = '0123456789ABCDEF';
   let color = '#';
   for (let i = 0; i < 6; i++) {
     color += letters[Math.floor(Math.random() * 16)];
   }
   return color;
}
function updatePalette(colors) {
  const colorBoxes = paletteContainer.querySelectorAll('.color-box');
  colorBoxes.forEach((box, index) => {
   const color = colors[index];
   const colorDiv = box.querySelector('.color');
   const hexValue = box.querySelector('.hex-value');
    colorDiv.style.backgroundColor = color;
    hexValue.textContent = color;
  });   
}