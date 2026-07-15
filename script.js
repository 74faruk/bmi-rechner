const heightInput = document.getElementById("heightInput");
const weightInput = document.getElementById("weightInput");
const bmiValue = document.getElementById("bmiValue");
const bmiCategory = document.getElementById("bmiCategory");
const scaleMarker = document.getElementById("scaleMarker");

const SCALE_MIN = 15;
const SCALE_MAX = 40;

function categoryFor(bmi) {
  if (bmi < 18.5) return "Untergewicht";
  if (bmi < 25) return "Normalgewicht";
  if (bmi < 30) return "Übergewicht";
  return "Adipositas";
}

function calculate() {
  const heightCm = Number(heightInput.value);
  const weightKg = Number(weightInput.value);

  if (!heightCm || !weightKg) {
    bmiValue.textContent = "–";
    bmiCategory.textContent = "–";
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  bmiValue.textContent = bmi.toFixed(1);
  bmiCategory.textContent = categoryFor(bmi);

  const clamped = Math.min(Math.max(bmi, SCALE_MIN), SCALE_MAX);
  const percent = ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;
  scaleMarker.style.left = `${percent}%`;
}

heightInput.addEventListener("input", calculate);
weightInput.addEventListener("input", calculate);

calculate();
