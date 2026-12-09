const catalogName = "Каталог комп'ютерної графіки";

function formatLessonLength(minutes) {
  if (minutes <= 15) {
    return `${catalogName}: короткий практикум (${minutes} хв)`;
  }
  return `${catalogName}: розширена майстерня (${minutes} хв)`;
}

console.log(formatLessonLength(15));
console.log(formatLessonLength(16));
