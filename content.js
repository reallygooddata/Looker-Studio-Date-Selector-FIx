// Looker Studio Overlay Position Fix
// Adjusts the position of overlay elements to prevent them from being cut off

function adjustOverlayPosition() {
  const overlay = document.querySelector("div.cdk-overlay-connected-position-bounding-box");
  if (overlay) {
    overlay.style.top = '150px';
  }
}

// Run the adjustment when the page loads
adjustOverlayPosition();

// Also run when new overlays might be created (using MutationObserver)
const observer = new MutationObserver(function(mutations) {
  mutations.forEach(function(mutation) {
    if (mutation.type === 'childList') {
      // Check if any new overlay elements were added
      mutation.addedNodes.forEach(function(node) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.classList && node.classList.contains('cdk-overlay-connected-position-bounding-box')) {
            node.style.top = '150px';
          }
          // Also check for overlays within the added node
          const overlays = node.querySelectorAll && node.querySelectorAll('div.cdk-overlay-connected-position-bounding-box');
          if (overlays) {
            overlays.forEach(function(overlay) {
              overlay.style.top = '150px';
            });
          }
        }
      });
    }
  });
});

// Start observing the document for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});
