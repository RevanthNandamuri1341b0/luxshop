/*
  LuxShop JavaScript
  ------------------
  This script powers subtle interactions on the LuxShop boutique site.  It
  introduces a 3D scroll effect by gently rotating product cards as they move
  through the viewport.  The effect is recalculated on both scroll and
  resize to keep everything feeling smooth and immersive.
*/

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.product-card');

  /**
   * Update the rotation of each card based on its position in the viewport.
   * Cards closer to the centre remain straight; those towards the edges
   * rotate slightly to create a subtle 3D effect during scrolling.
   */
  function updateCards() {
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      // centre of element relative to viewport centre
      const elementCentre = rect.top + rect.height / 2;
      const viewportCentre = window.innerHeight / 2;
      const offset = elementCentre - viewportCentre;
      // map offset proportionally to an angle; clamp within ±30° for realism
      const angle = Math.max(Math.min(offset / window.innerHeight * 60, 30), -30);
      card.style.transform = `rotateY(${angle}deg)`;
    });
  }

  // Initial call
  updateCards();

  // Attach listeners
  window.addEventListener('scroll', () => {
    requestAnimationFrame(updateCards);
  });
  window.addEventListener('resize', updateCards);
});