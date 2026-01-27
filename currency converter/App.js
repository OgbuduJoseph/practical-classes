const currencyFirstEl = document.getElementById("currency-first");
 
const worthFirstEl = document.getElementById("worth-first")

const currencySecondEl = document.getElementById("currency-second");

const worthSecondEl = document.getElementById("worth-second")

const exchangeRateEl = document.getElementById("exchange-rate");
updateRate()

function updateRate(){
    fetch(`https://v6.exchangerate-api.com/v6/8f3d3f3e1f2c1e5b5f6b7c8d/latest/${currencyFirstEl.value}`)
    .then(res => res.json())
    .then(data => {
        const rate = data.conversion_rates[currencySecondEl.value];
        worthSecondEl.value = (worthFirstEl.value * rate).toFixed(4);
        exchangeRateEl.innerText = `1 ${currencyFirstEl.value} =  ${rate} ${currencySecondEl.value}`;
    });

}

currencyFirstEl.addEventListener("change", updateRate);

currencySecondEl.addEventListener("change", updateRate);

worthFirstEl.addEventListener("input", updateRate);
