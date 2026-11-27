import { loadComponents } from "./components.js";
import { initFeatures } from "./features.js";
import { initNavigation } from "./navigation.js";
import { initCalculator } from "./calculator.js";
import { initTheme } from "./theme.js";
import { initContactForm } from "./contact.js";
import { initAnimations } from './animations.js';

async function init() {
    try {
        await loadComponents();

        initNavigation();
        initTheme();
        initFeatures();
        initCalculator();
        initContactForm();
        initAnimations();

    } catch (error) {
        console.error(error);
    }
}

init();