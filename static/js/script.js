const TOTAL_IMAGES = 50;
const TOTAL_AUDIO = 4;
const TOTAL_PROMPTS = 12;

const structuredGenerationPrompt = {
  role: "system",
  objective: "Generate fictional text in an imagined animal language.",
  constraints: [
    "Output should sound phonetic, rhythmic, and non-human.",
    "Each phrase must contain 4-9 tokens.",
    "Use repeated consonant clusters and vowel shifts (ex: kra, thri, oo, ai).",
    "Avoid real-world words from existing languages.",
    "Append a short English gloss in brackets for meaning.",
    "Tone should imply jungle communication and social signaling."
  ],
  output_format: "<animal phrase> [English gloss]"
};

const generatedAnimalLanguagePhrases = [
  "Kraa-thii vorr naii shul",
  "Muru-kaa zhei zhei tor",
  "Rikko vaa thrumi kael",
  "Shoor-ii naku vell dra",
  "Brakka noom thai-rii",
  "Ulu-vek traa traa min",
  "Krii-mora denu pha",
  "Thaa-lok vui nari shen",
  "Droo-ket sai sai voh",
  "Neh-rii kalo murr-tai",
  "Fraa-din vok shii laa",
  "Turu-zen khai moor vii",
  "Grai-thum noor-eka sai",
  "Pekka rru nava thii",
  "Sha-vool kree nai toru",
  "Orru-khai mii thren ka"
];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const promptPool = shuffle(
  generatedAnimalLanguagePhrases.slice(0, TOTAL_PROMPTS).map((text, i) => ({
    id: i + 1,
    text,
  }))
);

const audioPool = shuffle(
  Array.from({ length: TOTAL_AUDIO }, (_, i) => ({
    id: i + 1,
    label: `Recovered Audio Log ${String(i + 1).padStart(2, "0")}`,
    src: `./sounds/animal_${i}.wav`,
  }))
);

const imageOrder = shuffle(Array.from({ length: TOTAL_IMAGES }, (_, i) => i));

const images = imageOrder.map((sourceIndex, slotIndex) => {
  const prompt = promptPool[slotIndex % promptPool.length];
  const audio = audioPool[slotIndex % audioPool.length];
  return {
    slot: slotIndex,
    sourceIndex,
    id: String(sourceIndex).padStart(2, "0"),
    src: `./images/animal_${sourceIndex}.png`,
    prompt,
    audio,
  };
});

const telemetryEl = document.getElementById("telemetry");
const slideImageEl = document.getElementById("slide-image");
const slideCaptionEl = document.getElementById("slide-caption");
const slideCounterEl = document.getElementById("slide-counter");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");
const thumbStripEl = document.getElementById("thumb-strip");
const assignmentMetaEl = document.getElementById("assignment-meta");
const assignmentPromptEl = document.getElementById("assignment-prompt");
const assignmentAudioEl = document.getElementById("assignment-audio");

let currentIndex = 0;

function setTelemetry(msg) {
  telemetryEl.textContent = `Telemetry: ${msg}`;
}

function setSlide(index) {
  currentIndex = (index + images.length) % images.length;
  const item = images[currentIndex];

  slideImageEl.src = item.src;
  slideImageEl.alt = `ARCHIVE-FRAME-${item.id}`;
  slideCaptionEl.textContent = `SLOT-${String(item.slot + 1).padStart(2, "0")} :: SOURCE animal_${item.sourceIndex}.png`;
  slideCounterEl.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${TOTAL_IMAGES}`;

  assignmentMetaEl.textContent = `Assigned PROMPT-${String(item.prompt.id).padStart(2, "0")} + AUDIO-${String(item.audio.id).padStart(2, "0")}`;
  assignmentPromptEl.textContent = item.prompt.text;
  assignmentAudioEl.src = item.audio.src;
  assignmentAudioEl.dataset.label = item.audio.label;

  document.querySelectorAll(".thumb-btn").forEach((btn, i) => {
    btn.classList.toggle("active", i === currentIndex);
  });

  const activeThumb = thumbStripEl.children[currentIndex];
  if (activeThumb) {
    activeThumb.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  setTelemetry(`Frame ${currentIndex + 1}: animal_${item.sourceIndex}.png with PROMPT-${item.prompt.id} + AUDIO-${item.audio.id}`);
}

function buildThumbs() {
  images.forEach((img, idx) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "thumb-btn";
    button.innerHTML = `<img src="${img.src}" alt="Thumb ${img.id}" loading="lazy" />`;

    const imageTag = button.querySelector("img");
    imageTag.addEventListener("error", () => {
      imageTag.src = "https://placehold.co/160x160/102118/8fc89d?text=MISSING";
    });

    button.addEventListener("click", () => setSlide(idx));
    thumbStripEl.appendChild(button);
  });
}

function bindControls() {
  prevBtn.addEventListener("click", () => setSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => setSlide(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "a") setSlide(currentIndex - 1);
    if (event.key === "ArrowRight" || event.key === "d" || event.key === " ") setSlide(currentIndex + 1);
  });

  slideImageEl.addEventListener("error", () => {
    slideImageEl.src = "https://placehold.co/1280x720/0f1d16/8fc89d?text=MISSING+ARCHIVE+FRAME";
  });

  assignmentAudioEl.addEventListener("error", () => {
    setTelemetry(`Missing audio: ${assignmentAudioEl.src}`);
  });
}

function init() {
  buildThumbs();
  bindControls();
  const randomStart = Math.floor(Math.random() * TOTAL_IMAGES);
  setSlide(randomStart);
  setTelemetry("Loaded randomized mapping for 50 animals, 12 prompts, and 4 sounds");
}

init();
