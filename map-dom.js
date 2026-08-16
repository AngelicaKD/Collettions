const elementData = new Map();

const button1 = document.querySelector("#btn1");
const button2 = document.querySelector("#btn2");

const button1 = document.querySelector("#btn1");
const button2 = document.querySelector("#btn2");

button1.addEventListener("click", () => {
  const data = elementData.get(button1);
  data.clicks++;
  console.log(`${data.label}: клікнуто ${data.clicks} разів`);
});

console.log(elementData.has(button1));

button1.remove();
elementData.delete(button1);
// не тестувала. створила як зразок
