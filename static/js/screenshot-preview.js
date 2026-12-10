"use strict";

const preview = document.querySelector("[data-screenshot-preview]");
if (preview instanceof HTMLDialogElement) {
    const image = preview.querySelector("[data-screenshot-preview-image]");
    const close = preview.querySelector("[data-screenshot-preview-close]");
    const triggers = Array.from(document.querySelectorAll("[data-screenshot-preview-trigger]"));
    let index = 0;

    function showScreenshot(position) {
        index = (position + triggers.length) % triggers.length;
        const thumbnail = triggers[index].querySelector("img");
        image.alt = thumbnail.alt;
        image.src = thumbnail.currentSrc || thumbnail.src;
    }

    triggers.forEach((trigger, position) => {
        trigger.addEventListener("click", () => {
            showScreenshot(position);
            preview.showModal();
        });
    });

    preview.querySelectorAll("[data-preview-step]").forEach(button => {
        button.addEventListener("click", () => showScreenshot(index + Number(button.dataset.previewStep)));
    });

    preview.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showScreenshot(index + (event.key === "ArrowLeft" ? -1 : 1));
        }
    });

    close.addEventListener("click", () => preview.close());
    preview.addEventListener("click", event => {
        if (event.target === preview) preview.close();
    });

    preview.addEventListener("close", () => {
        image.removeAttribute("src");
        image.alt = "";
    });
}
