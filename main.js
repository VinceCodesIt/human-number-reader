const input = document.querySelector("#number");
const button = document.querySelector(".convert");
const text = document.querySelector(".output");

button.addEventListener("click", function () {
    const string = input.value;
    const main = Number(string)
   /*  console.log(string);
    console.log(main); */
    if (main) {
        text.textContent = input.value;
        text.classList.add("success");
    }
    else {
        text.textContent = "Please enter a number only!"
        text.classList.remove("success");
        text.classList.add("error");
    }
})

