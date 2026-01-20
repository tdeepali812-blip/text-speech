// Get page elements
const textArea = document.getElementById('textToConvert');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const clearBtn = document.getElementById('clearBtn');
const voiceSelect = document.getElementById('voiceSelect');
const rateInput = document.getElementById('rate');
const pitchInput = document.getElementById('pitch');

function loadVoices() {
  if (!voiceSelect) return;
  const voices = speechSynthesis.getVoices() || [];
  voiceSelect.innerHTML = '';
  voices.forEach(voice => {
    const opt = document.createElement('option');
    opt.value = voice.name;
    opt.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(opt);
  });
  // If no voice selected, pick the default first voice
  if (voiceSelect.options.length && !voiceSelect.value) voiceSelect.selectedIndex = 0;
}

// Ensure voices are loaded once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  loadVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
});

// Play speech
if (playBtn) {
  playBtn.addEventListener('click', () => {
    const text = textArea && textArea.value;
    if (!text) return;
    const utter = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices() || [];
    const selected = voices.find(v => v.name === (voiceSelect && voiceSelect.value));
    if (selected) utter.voice = selected;
    utter.rate = rateInput ? parseFloat(rateInput.value) : 1;
    utter.pitch = pitchInput ? parseFloat(pitchInput.value) : 1;
    speechSynthesis.speak(utter);
  });
}
 
// Stop speech
if (stopBtn) stopBtn.addEventListener('click', () => speechSynthesis.cancel());

// Clear textbox
if (clearBtn && textArea) clearBtn.addEventListener('click', () => textArea.value = '');
