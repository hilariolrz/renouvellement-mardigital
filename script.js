// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Fermer le menu au clic sur un lien
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Charger les formations
async function loadFormations() {
    try {
        // Essayer de charger depuis localStorage (admin)
        const savedFormations = localStorage.getItem('formations');
        let formations = [];
        
        if (savedFormations) {
            formations = JSON.parse(savedFormations);
        } else {
            // Fallback sur le fichier JSON
            const response = await fetch('formations.json');
            const data = await response.json();
            formations = data.formations || [];
        }

        displayFormations(formations);
    } catch (error) {
        console.error('Erreur chargement formations:', error);
        document.getElementById('formations-list').innerHTML = 
            '<div class="error">Erreur de chargement des formations</div>';
    }
}

function displayFormations(formations) {
    const container = document.getElementById('formations-list');
    
    if (formations.length === 0) {
        container.innerHTML = '<div class="loading">Aucune formation disponible</div>';
        return;
    }

    container.innerHTML = formations.map(formation => `
        <div class="formation-card">
            <div class="formation-image">
                <img src="Fr/${formation.image}" alt="${formation.titre}" 
                     onerror="this.src='https://via.placeholder.com/400x300'">
            </div>
            <div class="formation-content">
                <h3>${formation.titre}</h3>
                <p>${formation.description}</p>
                <ul class="formation-modules">
                    ${formation.modules.map(module => `<li>${module}</li>`).join('')}
                </ul>
                <div class="formation-prix">${formation.prix}</div>
                <a href="#contact" class="btn" style="width: 100%; text-align: center;">S'inscrire</a>
            </div>
        </div>
    `).join('');
}

// Gestionnaire du formulaire de contact
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Envoi...';
    btn.disabled = true;

    // Simuler l'envoi
    setTimeout(() => {
        alert('Message envoyé ! Nous vous contacterons bientôt.');
        e.target.reset();
        btn.textContent = 'Envoyer';
        btn.disabled = false;
    }, 1000);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Charger les formations au démarrage
loadFormations();