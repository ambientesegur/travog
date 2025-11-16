(function() {
    const priceConfigs = {
        '4 Travesseiros': {
            comparePrice: '69,90',
            salePrice: '39,90',
            installmentPrice: '3,98'
        },
        '8 Travesseiros': {
            comparePrice: '139,80',
            salePrice: '79,90',
            installmentPrice: '7,98'
        }
    };

    function formatPrice(price) {
        return `R$ ${price}`;
    }

    function updatePrices(selectedValue) {
        const config = priceConfigs[selectedValue];
        if (!config) return;

        const comparePriceElement = document.querySelector('.price--compare');
        const salePriceElement = document.querySelector('.price--highlight');
        const installmentElement = document.querySelector('#juros');
        const aVistaElements = document.querySelectorAll('#total-a-vista, #total-boleto');

        if (comparePriceElement) {
            const visibleText = comparePriceElement.querySelector('.visually-hidden');
            comparePriceElement.innerHTML = visibleText ? visibleText.outerHTML : '';
            comparePriceElement.innerHTML += formatPrice(config.comparePrice);
        }

        if (salePriceElement) {
            const visibleText = salePriceElement.querySelector('.visually-hidden');
            salePriceElement.innerHTML = visibleText ? visibleText.outerHTML : '';
            salePriceElement.innerHTML += formatPrice(config.salePrice);
        }

        if (installmentElement) {
            installmentElement.textContent = formatPrice(config.installmentPrice);
        }

        aVistaElements.forEach(element => {
            element.textContent = formatPrice(config.salePrice);
        });

        const selectedValueDisplay = document.querySelector('.product-form__selected-value');
        if (selectedValueDisplay) {
            selectedValueDisplay.textContent = selectedValue;
        }
    }

    function init() {
        const radioButtons = document.querySelectorAll('.block-swatch__radio');
        
        radioButtons.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.checked) {
                    updatePrices(this.value);
                }
            });
        });

        const checkedRadio = document.querySelector('.block-swatch__radio:checked');
        if (checkedRadio) {
            updatePrices(checkedRadio.value);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
