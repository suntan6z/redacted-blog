// Confort de lecture (articles et guide) :
// - barre de progression de lecture en haut de l'écran
// - bouton « retour en haut » qui apparaît après un peu de défilement

const barre = document.querySelector('.progression-lecture span');
const boutonHaut = document.querySelector('.retour-haut');

function majLecture() {
    const hauteurDefilable = document.documentElement.scrollHeight - window.innerHeight;
    // Si la page tient entièrement à l'écran, tout est déjà lu
    const progression = hauteurDefilable > 0 ? window.scrollY / hauteurDefilable : 1;

    barre.style.transform = `scaleX(${Math.min(Math.max(progression, 0), 1)})`;
    boutonHaut.classList.toggle('visible', window.scrollY > 300);
}

window.addEventListener('scroll', majLecture, { passive: true });
window.addEventListener('resize', majLecture);
majLecture();
