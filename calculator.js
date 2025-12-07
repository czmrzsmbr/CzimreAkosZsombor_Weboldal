document.addEventListener("DOMContentLoaded", function() {
    const sizeSelector = document.getElementById("size-selector");
    const toppingCheckboxes = document.querySelectorAll(".topping-checkbox");
    
    const basePriceDisplay = document.getElementById("base-price-display");
    const toppingsList = document.getElementById("selected-toppings-list");
    const totalPriceDisplay = document.getElementById("total-price");

    const TOPPING_PRICE = 300;

    function calculatePrice() {
        let currentPrice = parseInt(sizeSelector.value);
        
        basePriceDisplay.textContent = currentPrice;

        let selectedToppingsHTML = "";
        let toppingCount = 0;

        toppingCheckboxes.forEach(function(checkbox) {
            if (checkbox.checked) {
                currentPrice += TOPPING_PRICE;
                selectedToppingsHTML += `<li>${checkbox.value} (+${TOPPING_PRICE} Ft)</li>`;
                toppingCount++;
            }
        });

        if (toppingCount === 0) {
            toppingsList.innerHTML = "<li>Nincs extra kiválasztva</li>";
        } else {
            toppingsList.innerHTML = selectedToppingsHTML;
        }

        totalPriceDisplay.textContent = currentPrice;
    }

    sizeSelector.addEventListener("change", calculatePrice);

    toppingCheckboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", calculatePrice);
    });

    calculatePrice();
});