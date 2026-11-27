export function initContactForm() {
    const form = document.querySelector("#contact-form");

    if (!form) return;

    const fullName = document.querySelector("#full-name");
    const email = document.querySelector("#email");
    const subject = document.querySelector("#subject");
    const message = document.querySelector("#message");
    const formStatus = document.querySelector("#form-status");

    const fields = [fullName, email, subject, message];

    // Show validation error
    function showError(field, errorMessage) {
        const errorId = field.getAttribute("aria-describedby");
        const errorElement = document.getElementById(errorId);

        field.classList.add("is-invalid");
        field.setAttribute("aria-invalid", "true");

        errorElement.textContent = errorMessage;
    }

    // Clear validation error
    function clearError(field) {
        const errorId = field.getAttribute("aria-describedby");
        const errorElement = document.getElementById(errorId);

        field.classList.remove("is-invalid");
        field.removeAttribute("aria-invalid");

        errorElement.textContent = "";
    }

    // Validate individual field
    function validateField(field) {
        const value = field.value.trim();

        clearError(field);

        switch (field.id) {
            case "full-name":
                if (!value) {
                    showError(field, "Please enter your full name.");
                    return false;
                }

                if (value.length < 2 || value.length > 100) {
                    showError(field, "Name must contain 2–100 characters.");
                    return false;
                }

                break;

            case "email":
                if (!value) {
                    showError(field, "Please enter your email address.");
                    return false;
                }

                if (field.validity.typeMismatch) {
                    showError(field, "Please enter a valid email address.");
                    return false;
                }

                break;

            case "subject":
                if (!value) {
                    showError(field, "Please select a subject.");
                    return false;
                }

                break;

            case "message":
                if (!value) {
                    showError(field, "Please enter your message.");
                    return false;
                }

                if (value.length < 10 || value.length > 1000) {
                    showError(field, "Message must contain 10–1000 characters.");
                    return false;
                }

                break;
        }

        return true;
    }

    // Validate fields during interaction
    fields.forEach((field) => {
        field.addEventListener("blur", () => {
            validateField(field);
        });

        field.addEventListener("input", () => {
            formStatus.textContent = "";
            formStatus.classList.remove("is-success");

            if (field.classList.contains("is-invalid")) {
                validateField(field);
            }
        });
    });

    subject.addEventListener("change", () => {
        validateField(subject);
        formStatus.textContent = "";
        formStatus.classList.remove("is-success");
    });

    // Handle form submission
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        formStatus.textContent = "";
        formStatus.classList.remove("is-success");

        let isValid = true;
        let firstInvalidField = null;

        fields.forEach((field) => {
            if (!validateField(field)) {
                isValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        });

        if (!isValid) {
            firstInvalidField.focus();
            return;
        }

        form.reset();

        fields.forEach(clearError);

        formStatus.textContent =
            "Thank you! Your message has been successfully validated. This is a demo submission.";

        formStatus.classList.add("is-success");
    });
}