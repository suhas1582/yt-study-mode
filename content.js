function removeRecommendations() {
  if (window.location.pathname !== "/watch") {
    return;
  }

  const secondary = document.querySelector("#secondary.ytd-watch-flexy");

  if (secondary && secondary.hasChildNodes()) {
    secondary.replaceChildren();
  }
}

const observer = new MutationObserver(() => {
  removeRecommendations();
});

observer.observe(document.body, {
  childList: true,
  subTree: true,
});

removeRecommendations();