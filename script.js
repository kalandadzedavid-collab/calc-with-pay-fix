const keys = document.querySelectorAll(".key");
const display = document.querySelector("#display");
const delBtn = document.querySelector(".del");
const resetBtn = document.querySelector(".reset");
const resultBtn = document.querySelector(".result");
const theme = document.querySelector(".theme");
const themeBtn = document.querySelector(".themebtn");
const bodyElement = document.querySelector("body");
const keyboard = document.querySelector(".keyboard");
const h1Text = document.querySelector(".h1");
const paraText = document.querySelector(".paratext");
const modal = document.querySelector(".modal");
const modalCloseBtn = document.querySelector(".closeBtn");
let isPayment = false;

const payForm = document.querySelector(".payment");
const emailInput = document.querySelector("#email");
const cardInfo = document.querySelector("#card");
const cardMonth = document.querySelector(".expmonth");
const cardCvc = document.querySelector(".cvc");
const cardName = document.querySelector("#name");
const payBtn = document.querySelector(".submitpay");

const sucessModal = document.querySelector(".sucess");

for (let key of keys) {
  key.addEventListener("click", () => {
    clearDisplay();
    let value = key.value;
    display.value += value;
  });
}

delBtn.addEventListener("click", () => {
  clearDisplay();
  display.value = display.value.slice(0, -1);
});

resetBtn.addEventListener("click", () => {
  display.value = "";
});

resultBtn.addEventListener("click", () => {
  if (isPayment) {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "error";
    }
  } else {
    modal.classList.remove("hidden");
  }
});

modalCloseBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

function clearDisplay() {
  if (
    display.value === "error" ||
    display.value === "NaN" ||
    display.value === "Infinity" ||
    display.value === "undefined"
  ) {
    display.value = "";
  }
}

// let num = 0;
theme.addEventListener("click", () => {
  //   num++;
  //   if (num == 1) {
  //     bodyElement.classList.remove("demothirdstyle");
  //     bodyElement.classList.add("demofirststyle");
  //   } else if (num == 2) {
  //     bodyElement.classList.remove("demofirststyle");
  //     bodyElement.classList.add("demosecondstyle");
  //   } else {
  //     bodyElement.classList.remove("demosecondstyle");
  //     bodyElement.classList.add("demothirdstyle");
  //     num = 0;
  //   }
  //   console.log(num);

  bodyElement.classList.toggle("bodybckg");
  display.classList.toggle("displaywhite");
  display.classList.toggle("textblack");
  paraText.classList.toggle("textblack");
  h1Text.classList.toggle("textblack");
  themeBtn.classList.toggle("justifyend");
  themeBtn.classList.toggle("btnandformbg");
  keyboard.classList.toggle("btnandformbg");
  delBtn.classList.toggle("btnlightcol");
  resetBtn.classList.toggle("btnlightcol");
});

cardInfo.setAttribute("placeholder", "1234 1234 1234 1234");
cardMonth.setAttribute("placeholder", "MM / YY");
cardCvc.setAttribute("placeholder", "CVC");
cardName.setAttribute("placeholder", "Full name on card");

payForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let result = formFunc();
  if (result === true) {
    payForm.reset();
    modal.classList.add("hidden");
    sucessModal.classList.remove("hidden");

    setTimeout(() => {
      sucessModal.classList.add("hidden");
    }, 5000);
    isPayment = true;
  }
});

function formFunc() {
  let value = true;

  const emailtext = emailInput.value;
  const cardInfoText = cardInfo.value;
  const cardMonthText = cardMonth.value;
  const cardCvcText = cardCvc.value;
  const cardNameText = cardName.value;

  if (!emailtext.includes("@") || !emailtext.includes(".")) {
    emailInput.classList.add("error");
    value = false;
  } else {
    emailInput.classList.remove("error");
  }

  if (cardInfoText.length !== 16) {
    cardInfo.classList.add("error");
    value == false;
  } else {
    cardInfo.classList.remove("error");
  }

  if (cardMonthText[2] !== "/" || cardMonthText.length !== 5) {
    cardMonth.classList.add("error");
    value = false;
  } else {
    cardMonth.classList.remove("error");
  }

  if (cardCvcText.length !== 3) {
    cardCvc.classList.add("error");
    value = false;
  } else {
    cardCvc.classList.remove("error");
  }

  if (!cardNameText.includes(" ") && cardNameText.length < 6) {
    cardName.classList.add("error");
    value = false;
  } else {
    cardName.classList.remove("error");
  }
  return value;
}
