const plans = {
    basic: 9,
    pro: 19,
    business: 39
};

const YEARLY_DISCOUNT = 0.2;

export function initCalculator() {
    const calculator = document.querySelector(
        '#pricing-calculator'
    );

    if (!calculator) return;

    const billingButtons = document.querySelectorAll(
        '[data-billing]'
    );

    const priceElements = document.querySelectorAll(
        '[data-price]'
    );

    const planButtons = document.querySelectorAll(
        '[data-select-plan]'
    );

    const planSelect = document.querySelector('#calculator-plan');
    const usersInput = document.querySelector('#calculator-users');
    const usersCount = document.querySelector('#users-count');
    const monthlyCost = document.querySelector('#monthly-cost');
    const yearlyCost = document.querySelector('#yearly-cost');

    let billingPeriod = 'monthly';

    // Format currency
    function formatCurrency(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(value);
    }

    // Get plan price
    function getPlanPrice(plan) {
        const price = plans[plan];

        return billingPeriod === 'yearly'
            ? price * (1 - YEARLY_DISCOUNT)
            : price;
    }

    // Update pricing cards
    function updatePrices() {
        priceElements.forEach(element => {
            const plan = element.dataset.price;
            const price = getPlanPrice(plan);

            element.textContent = billingPeriod === 'monthly'
                ? `$${price}`
                : formatCurrency(price);
        });
    }

    // Update calculator
    function updateCalculator() {
        const selectedPlan = planSelect.value;
        const users = Number(usersInput.value);

        const price = getPlanPrice(selectedPlan);
        const monthly = price * users;
        const yearly = monthly * 12;

        usersCount.textContent = users;
        monthlyCost.textContent = formatCurrency(monthly);
        yearlyCost.textContent = formatCurrency(yearly);
    }

    // Monthly / Yearly toggle
    billingButtons.forEach(button => {
        button.addEventListener('click', () => {
            billingPeriod = button.dataset.billing;

            billingButtons.forEach(item => {
                const isActive = item === button;

                item.classList.toggle('is-active', isActive);

                item.setAttribute(
                    'aria-pressed',
                    String(isActive)
                );
            });

            updatePrices();
            updateCalculator();
        });
    });

    // Select plan from pricing card
    planButtons.forEach(button => {
        button.addEventListener('click', () => {
            planSelect.value = button.dataset.selectPlan;

            updateCalculator();

            calculator.scrollIntoView({
                behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'instant' : 'smooth',
                block: 'start'
            });
        });
    });

    // Calculator events
    planSelect.addEventListener('change', updateCalculator);
    usersInput.addEventListener('input', updateCalculator);

    // Initial state
    updatePrices();
    updateCalculator();
}