/* =========================================================
    Generic Modal Module
    Reusable for any modal (search, login, cart, etc.)
    Handles:
    - Open / Close modal
    - Accessibility attribute   - Focus management (customizable index)
    - Focus management (customizable index)
    - Keyboard support (Escape key)
==========================================================*/

export function initModal({ modalId, openButtonId, closeButtonId, activeClass, focusIndex = 0 }) {
    const modal = document.getElementById(modalId);
    const openButton = document.getElementById(openButtonId);
    const closeButton = document.getElementById(closeButtonId);

    if (modal && openButton && closeButton) {
        // Check if modal is currently open
        const isOpen = () => modal.classList.contains(activeClass);

        // Open modal
        const openModal = () => {
            if (!isOpen()) {
                modal.classList.add(activeClass);
                modal.setAttribute("aria-hidden", "false");

                // wait for CSS transition to start
                setTimeout(() => {
                    const focusableElements = modal.querySelectorAll("input, button, a, textarea, select");

                    if (focusableElements.length > 0) {
                        const targetIndex = Math.min(focusIndex, focusableElements.length - 1);
                        focusableElements[targetIndex].focus();
                    }
                }, 50);
            }
        };

        // Close modal
        const closeModal = () => {
            if (isOpen()) {
                modal.classList.remove(activeClass);
                modal.setAttribute("aria-hidden", "true");
                openButton.focus(); // Return focus to trigger button
            }
        };

        // Toggle modal (optional use case)
        const toggleModal = () => (isOpen() ? closeModal() : openModal());

        // Event listeners
        openButton.addEventListener("click", openModal);
        closeButton.addEventListener("click", closeModal);

        // Close modal on Escape key
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && isOpen()) {
                closeModal();
            }
        });

        // Return API if needed elsewhere
        return { openModal, closeModal, toggleModal };
    }
}