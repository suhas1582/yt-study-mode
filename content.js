function removeRecommendations() {
    if (window.location.pathname !== "/watch") {
        return;
    }

    const secondary = document.getElementById("secondary");

    if (secondary && secondary.hasChildNodes()) {
        secondary.replaceChildren();
    }
}

const observer = new MutationObserver(() => {
    removeRecommendations();
});

observer.observe(document.body, {
    childList: true,
    subTree: true
});

removeRecommendations();