document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("orderForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let vanHiba = false;

        const nevInput = document.getElementById("nev");
        const errorNev = document.getElementById("error-nev");
        
        if (nevInput.value.trim() === "") {
            errorNev.style.display = "block";
            nevInput.classList.add("input-error");
            vanHiba = true;
        } else {
            errorNev.style.display = "none";
            nevInput.classList.remove("input-error");
        }

        const emailInput = document.getElementById("email");
        const errorEmail = document.getElementById("error-email");
        
        if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
            errorEmail.style.display = "block";
            emailInput.classList.add("input-error");
            vanHiba = true;
        } else {
            errorEmail.style.display = "none";
            emailInput.classList.remove("input-error");
        }

        const telInput = document.getElementById("telefon");
        const errorTel = document.getElementById("error-telefon");

        if (telInput.value.length < 10) {
            errorTel.style.display = "block";
            telInput.classList.add("input-error");
            vanHiba = true;
        } else {
            errorTel.style.display = "none";
            telInput.classList.remove("input-error");
        }

        const fizetesInput = document.getElementById("fizetes");
        const errorFizetes = document.getElementById("error-fizetes");

        if (fizetesInput.value === "") {
            errorFizetes.style.display = "block";
            fizetesInput.classList.add("input-error");
            vanHiba = true;
        } else {
            errorFizetes.style.display = "none";
            fizetesInput.classList.remove("input-error");
        }

        const pizzaInput = document.getElementById("pizzaTipus");
        const errorPizza = document.getElementById("error-pizza");

        if (pizzaInput.value === "") {
            errorPizza.style.display = "block";
            pizzaInput.classList.add("input-error");
            vanHiba = true;
        } else {
            errorPizza.style.display = "none";
            pizzaInput.classList.remove("input-error");
        }

        const atvetelInputs = document.getElementsByName("atvetel");
        const errorAtvetel = document.getElementById("error-atvetel");
        let atvetelValasztva = false;

        for (let i = 0; i < atvetelInputs.length; i++) {
            if (atvetelInputs[i].checked) {
                atvetelValasztva = true;
                break;
            }
        }

        if (!atvetelValasztva) {
            errorAtvetel.style.display = "block";
            vanHiba = true;
        } else {
            errorAtvetel.style.display = "none";
        }

        const aszfInput = document.getElementById("aszf");
        const errorAszf = document.getElementById("error-aszf");

        if (!aszfInput.checked) {
            errorAszf.style.display = "block";
            vanHiba = true;
        } else {
            errorAszf.style.display = "none";
        }

        if (vanHiba) {
            console.log("Hibás űrlap, nem küldjük el.");
        } else {
            alert("Sikeres rendelés! Hamarosan érkezik a pizza. 🍕");
            form.reset();
        }
    });
});