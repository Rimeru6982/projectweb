document.getElementById('anneeCourante').textContent = new Date().getFullYear();

document.getElementById('formContact').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const prenom = document.getElementById('prenom').value.trim();
    const nom = document.getElementById('nom').value.trim();
    const email = document.getElementById('email').value.trim();
    const tel = document.getElementById('tel').value.trim();
    const sujet = document.getElementById('sujet').value;
    const msg = document.getElementById('msg').value.trim();
    
    if (!prenom || !nom || !email || !sujet || !msg) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
    }
    
    let emailBody = `Nom: ${prenom} ${nom}\nEmail: ${email}\n`;
    
    if (tel) {
        emailBody += `Téléphone: ${tel}\n`;
    }
    
    emailBody += `\nMessage:\n${msg}`;
    
    const sujetSelect = document.getElementById('sujet');
    const sujetText = sujetSelect.options[sujetSelect.selectedIndex].text;
    
    const mailtoLink = `mailto:mahmoudfrikha14@gmail.com?subject=${encodeURIComponent(sujetText)}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoLink;
    
    const succesMessage = document.getElementById('succesForm');
    succesMessage.classList.remove('hidden');
    
    document.getElementById('formContact').reset();
    
    setTimeout(() => {
        succesMessage.classList.add('hidden');
    }, 5000);
    
    succesMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

const inputs = document.querySelectorAll('#formContact input[required], #formContact textarea[required], #formContact select[required]');

inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() === '') {
            this.classList.add('is-invalid');
            this.classList.remove('is-valid');
        } else {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    });
    
    input.addEventListener('input', function() {
        if (this.classList.contains('is-invalid') && this.value.trim() !== '') {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    });
});

const emailInput = document.getElementById('email');
emailInput.addEventListener('blur', function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
        this.classList.add('is-invalid');
        this.classList.remove('is-valid');
    } else {
        this.classList.remove('is-invalid');
        this.classList.add('is-valid');
    }
});

const telInput = document.getElementById('tel');
telInput.addEventListener('input', function() {
    this.value = this.value.replace(/[^\d\s+]/g, '');
});

console.log('Contact form initialized successfully ⚓');