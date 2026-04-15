//********************************Checking Dom state**************************** */

// if (document.readyState === "loading") {
//   console.log("dom is loading");
// } else {
//   console.log("dom is done loading");
// }

// const buttonList = document.querySelectorAll("button");
// console.log(buttonList);

// let isToggled = false;

// for (const button of buttonList) {
//   button.addEventListener("click", () => {
//     if (button.classList.contains("filled")) {
//       button.classList.remove("filled");
//       button.innerHTML = "&#9825;";
//     } else {
//       button.classList.add("filled");
//       button.innerHTML = "&#10084;";
//     }
//   });
// }

//********************************Event propagation**************************** */

// const div = document.querySelector("div");
// const button = document.querySelector("button");

// div.addEventListener("click", (event) => {
//   console.log("Div Clicked");
//   console.log(event);
// });

// button.addEventListener("click", (event) => {
//   console.log("Button Clicked!");
//   console.log(event);
//   event.stopPropagation();
// });

// const div = document.querySelector("div");

// div.addEventListener("click", (event) => {
//   console.log("Div Clicked");
//   console.log(event);
//   console.log((event.target.style.color = "red"));
// });

//********************************Lab Work**************************** */

//get text from html
const textInput = document.querySelector("#text-input");
const charCount = document.querySelector("#char-count");

textInput.addEventListener("input", () => {
  const textValue = textInput.value;
  const textLength = textValue.length;

  //on Length 50 text turn red , and trim extra input
  if (textLength >= 50) {
    textInput.value = textValue.slice(0, 50);
    charCount.style.color = "red";
  } else {
    charCount.style.color = "black";
  }
  charCount.innerHTML = `Character Count: ${textLength}/50`;
});
