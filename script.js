// Voeg een click event toe aan alle kaarten
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h2').innerText;
        console.log(`Je gaat naar het artikel: ${title}`);
    });
});