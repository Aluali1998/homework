// const slider = document.getElementById("risk-slider");
// const percentEl = document.getElementById("gauge-percent");
// const riskEl = document.getElementById("gauge-risk");
// const arcFill = document.querySelector(".gauge__arc-fill");

// const ARC_LENGTH = arcFill.getTotalLength();

// function updateGauge() {
//   const value = Number(slider.value);

//   slider.style.setProperty("--fill", `${value}%`);

//   const percent = Math.round(1 + (value / 100) * 24);
//   percentEl.textContent = percent;

//   const offset = ARC_LENGTH - (ARC_LENGTH * value) / 100;
//   arcFill.style.strokeDasharray = ARC_LENGTH;
//   arcFill.style.strokeDashoffset = offset;

//   let riskText, riskColor;
//   if (value < 34) {
//     riskText = "Низкий риск";
//     riskColor = "#61bb75";
//   } else if (value < 67) {
//     riskText = "Средний риск";
//     riskColor = "#e0a83e";
//   } else {
//     riskText = "Высокий риск";
//     riskColor = "#e05a3e";
//   }

//   riskEl.textContent = riskText;
//   riskEl.style.color = riskColor;
//   arcFill.style.stroke = riskColor;
//   arcFill.style.color = riskColor;
// }

// slider.addEventListener("input", updateGauge);
// updateGauge();

//

const sliderElement = document.getElementById("risk-slider");

const percentElement = document.getElementById("gauge-percent");
const riskElement = document.getElementById("gauge-risk");
const arcElement = document.querySelector(".gauge__arc-fill");

const arcLength = arcElement.getTotalLength();
arcElement.style.strokeDasharray = arcLength;

function updateElement() {
  const sliderValue = Number(sliderElement.value);
  percentElement.textContent = sliderValue;
  let text;
  let color;
  if (sliderValue >= 17) {
    text = "Высокий риск";
    color = "var(--red-color)";
  } else if (sliderValue >= 9) {
    text = "Средний риск";
    color = "var(--yellow-color)";
  } else {
    text = "Низкий риск";
    color = "var(--green-color)";
  }
  riskElement.textContent = text;
  riskElement.style.color = color;
  arcElement.style.color = color;
  arcElement.style.stroke = color;
  const progress = sliderValue - 1;
  const range = 25 - 1;
  const fillPercent = (progress / range) * 100;
  sliderElement.style.setProperty("--fill", fillPercent + "%");

  const visibleLength = (arcLength * fillPercent) / 100;
  const offSet = arcLength - visibleLength;
  arcElement.style.setProperty("stroke-dashoffset", offSet);
}

updateElement();
sliderElement.addEventListener("input", updateElement);
