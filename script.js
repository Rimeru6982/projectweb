const quizData = [
    {
        id: 1,
        question: "Quel est le rêve de Monkey D. Luffy ?",
        type: "single",
        options: [
            "Devenir le meilleur épéiste",
            "Devenir le Roi des Pirates",
            "Trouver All Blue",
            "Cartographier le monde entier"
        ],
        correct: 1,
        explanation: "Le rêve de Luffy est de devenir le Roi des Pirates et de trouver le One Piece."
    },
    {
        id: 2,
        question: "Quel fruit du démon a mangé Luffy ?",
        type: "single",
        options: [
            "Mera Mera no Mi",
            "Gomu Gomu no Mi",
            "Hito Hito no Mi",
            "Yami Yami no Mi"
        ],
        correct: 1,
        explanation: "Luffy a mangé le Gomu Gomu no Mi (fruit du caoutchouc)."
    },
    {
        id: 3,
        question: "Qui était le premier membre à rejoindre l'équipage de Luffy ?",
        type: "single",
        options: [
            "Nami",
            "Zoro",
            "Usopp",
            "Sanji"
        ],
        correct: 1,
        explanation: "Roronoa Zoro, le chasseur de pirates, fut le premier à rejoindre Luffy."
    },
    {
        id: 4,
        question: "Quels sont les trois types de Haki ?",
        type: "multiple",
        options: [
            "Haki de l'Observation",
            "Haki de l'Armement",
            "Haki des Rois",
            "Haki de la Navigation"
        ],
        correct: [0, 1, 2],
        explanation: "Les trois types de Haki sont : l'Observation, l'Armement et le Haki des Rois (Conqueror's Haki)."
    },
    {
        id: 5,
        question: "Quel est le nom du bateau des Chapeaux de Paille ?",
        type: "single",
        options: [
            "Going Merry",
            "Thousand Sunny",
            "Oro Jackson",
            "Moby Dick"
        ],
        correct: 1,
        explanation: "Le Thousand Sunny est le bateau actuel des Chapeaux de Paille, succédant au Going Merry."
    },
    {
        id: 6,
        question: "Qui est le médecin de l'équipage des Chapeaux de Paille ?",
        type: "single",
        options: [
            "Brook",
            "Franky",
            "Chopper",
            "Usopp"
        ],
        correct: 2,
        explanation: "Tony Tony Chopper est le médecin de l'équipage. C'est un renne qui a mangé le fruit Hito Hito no Mi."
    },
    {
        id: 7,
        question: "Combien de Road Poneglyphs sont nécessaires pour trouver Laugh Tale ?",
        type: "single",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correct: 2,
        explanation: "Il faut 4 Road Poneglyphs pour déterminer l'emplacement de Laugh Tale, l'île où se trouve le One Piece."
    },
    {
        id: 8,
        question: "Sélectionnez tous les membres de l'équipage qui peuvent utiliser le Haki des Rois :",
        type: "multiple",
        options: [
            "Luffy",
            "Zoro",
            "Nami",
            "Sanji"
        ],
        correct: [0, 1],
        explanation: "Luffy et Zoro sont les seuls membres confirmés de l'équipage capables d'utiliser le Haki des Rois."
    },
    {
        id: 9,
        question: "Quel est le vrai nom de 'Gold Roger' ?",
        type: "single",
        options: [
            "Roger D. Gold",
            "Gol D. Roger",
            "Gold D. Roger",
            "Roger Gold"
        ],
        correct: 1,
        explanation: "Son vrai nom est Gol D. Roger, mais le Gouvernement Mondial l'appelle Gold Roger."
    },
    {
        id: 10,
        question: "Qui a entraîné Luffy pendant 2 ans ?",
        type: "single",
        options: [
            "Shanks",
            "Rayleigh",
            "Garp",
            "Mihawk"
        ],
        correct: 1,
        explanation: "Silvers Rayleigh, l'ancien second de Roger, a entraîné Luffy pendant le time-skip de 2 ans."
    },
    {
        id: 11,
        question: "Quelles sont les organisations secrètes du Gouvernement Mondial ? (plusieurs réponses)",
        type: "multiple",
        options: [
            "CP9",
            "CP0",
            "SWORD",
            "Les Révolutionnaires"
        ],
        correct: [0, 1],
        explanation: "CP9 et CP0 sont des organisations du Gouvernement Mondial. SWORD est de la Marine, et les Révolutionnaires s'opposent au Gouvernement."
    },
    {
        id: 12,
        question: "Quel est le nom de l'île où l'équipage s'est séparé pour 2 ans ?",
        type: "single",
        options: [
            "Sabaody",
            "Dressrosa",
            "Alabasta",
            "Whole Cake Island"
        ],
        correct: 0,
        explanation: "L'équipage s'est séparé à l'archipel Sabaody après l'attaque de Kuma."
    },
    {
        id: 13,
        question: "Qui sont les trois Amiraux après le time-skip ? (plusieurs réponses)",
        type: "multiple",
        options: [
            "Fujitora",
            "Aokiji",
            "Kizaru",
            "Ryokugyu"
        ],
        correct: [0, 2, 3],
        explanation: "Après le time-skip, les trois Amiraux sont Fujitora, Kizaru et Ryokugyu (Green Bull). Aokiji a quitté la Marine."
    },
    {
        id: 14,
        question: "Quel est le rêve de Nami ?",
        type: "single",
        options: [
            "Devenir la meilleure voleuse",
            "Dessiner une carte du monde entier",
            "Trouver le trésor de Captain John",
            "Ouvrir une plantation de mandarines"
        ],
        correct: 1,
        explanation: "Le rêve de Nami est de dessiner une carte complète du monde entier."
    },
    {
        id: 15,
        question: "Quel personnage a dit : 'Je vais devenir le plus grand épéiste du monde' ?",
        type: "single",
        options: [
            "Mihawk",
            "Shanks",
            "Zoro",
            "Ryuma"
        ],
        correct: 2,
        explanation: "C'est Roronoa Zoro qui a fait cette promesse, et c'est son rêve de surpasser Mihawk."
    }
];
let indexQuestionActuelle = 0;
let reponsesUtilisateur = [];
let quizDemarre = false;
const introQuiz = document.getElementById('introQuiz');
const formQuiz = document.getElementById('formQuiz');
const resultatsQuiz = document.getElementById('resultatsQuiz');
const btnDemarrerQuiz = document.getElementById('btnDemarrerQuiz');
const btnQuestionSuiv = document.getElementById('btnQuestionSuiv');
const btnSoumettreQuiz = document.getElementById('btnSoumettreQuiz');
const btnRecommencerQuiz = document.getElementById('btnRecommencerQuiz');
const questionsQuiz = document.getElementById('questionsQuiz');
const barreProgression = document.getElementById('barreProgression');
const texteProgression = document.getElementById('texteProgression');
function initQuiz() {
    btnDemarrerQuiz.addEventListener('click', demarrerQuiz);
    
    btnQuestionSuiv.addEventListener('click', allerQuestionSuivante);
    btnSoumettreQuiz.addEventListener('click', (e) => {
        e.preventDefault();
        soumettreQuiz();
    });
    btnRecommencerQuiz.addEventListener('click', recommencerQuiz);
    reponsesUtilisateur = new Array(quizData.length).fill(null);
}

function demarrerQuiz() {
    quizDemarre = true;
    introQuiz.classList.add('hidden');
    formQuiz.classList.remove('hidden');
    indexQuestionActuelle = 0;
    afficherQuestion(indexQuestionActuelle);
    mettreAJourProgression();
}

function afficherQuestion(index) {
    const question = quizData[index];
    
    let html = `
        <div class="question-block" data-question-id="${question.id}">
            <h3 class="question-title">
                <span class="question-number">Question ${index + 1}/${quizData.length}</span>
                ${question.question}
            </h3>
    `;
    
    if (question.type === 'single') {
        html += '<div class="options-container">';
        question.options.forEach((option, i) => {
            const isChecked = reponsesUtilisateur[index] === i ? 'checked' : '';
            html += `
                <label class="option-label">
                    <input type="radio" 
                           name="question_${question.id}" 
                           value="${i}" 
                           ${isChecked}
                           onchange="gererChangementReponse(${index}, ${i}, 'single')">
                    <span class="option-text">${option}</span>
                </label>
            `;
        });
        html += '</div>';
    } else if (question.type === 'multiple') {
        html += '<p class="multiple-hint"><i class="fas fa-info-circle"></i> Plusieurs réponses possibles</p>';
        html += '<div class="options-container">';
        question.options.forEach((option, i) => {
            const isChecked = reponsesUtilisateur[index] && reponsesUtilisateur[index].includes(i) ? 'checked' : '';
            html += `
                <label class="option-label">
                    <input type="checkbox" 
                           name="question_${question.id}" 
                           value="${i}" 
                           ${isChecked}
                           onchange="gererChangementReponse(${index}, ${i}, 'multiple')">
                    <span class="option-text">${option}</span>
                </label>
            `;
        });
        html += '</div>';
    }
    
    html += '</div>';
    
    questionsQuiz.innerHTML = html;
    
    mettreAJourEtatsBoutons();
}

function gererChangementReponse(indexQuestion, indexOption, type) {
    if (type === 'single') {
        reponsesUtilisateur[indexQuestion] = indexOption;
    } else if (type === 'multiple') {
        if (!reponsesUtilisateur[indexQuestion]) {
            reponsesUtilisateur[indexQuestion] = [];
        }
        
        const tableauReponses = reponsesUtilisateur[indexQuestion];
        const index = tableauReponses.indexOf(indexOption);
        
        if (index > -1) {
            tableauReponses.splice(index, 1);
        } else {
            tableauReponses.push(indexOption);
        }
        
        if (tableauReponses.length === 0) {
            reponsesUtilisateur[indexQuestion] = null;
        }
    }
    
    mettreAJourEtatsBoutons();
}

function allerQuestionSuivante() {
    if (indexQuestionActuelle < quizData.length - 1) {
        indexQuestionActuelle++;
        afficherQuestion(indexQuestionActuelle);
        mettreAJourProgression();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function mettreAJourEtatsBoutons() {
    const reponseActuelle = reponsesUtilisateur[indexQuestionActuelle];
    const aReponse = reponseActuelle !== null && reponseActuelle !== undefined;
    
    btnQuestionSuiv.disabled = !aReponse;
    
    if (indexQuestionActuelle === quizData.length - 1) {
        btnQuestionSuiv.classList.add('hidden');
        btnSoumettreQuiz.classList.remove('hidden');
        btnSoumettreQuiz.disabled = !aReponse;
    } else {
        btnQuestionSuiv.classList.remove('hidden');
        btnSoumettreQuiz.classList.add('hidden');
    }
}

function mettreAJourProgression() {
    const progression = ((indexQuestionActuelle + 1) / quizData.length) * 100;
    barreProgression.style.width = progression + '%';
    texteProgression.textContent = `Progression : ${indexQuestionActuelle + 1} / ${quizData.length}`;
}

function soumettreQuiz() {
    let score = 0;
    
    quizData.forEach((question, index) => {
        const reponseUtilisateur = reponsesUtilisateur[index];
        
        if (question.type === 'single') {
            if (reponseUtilisateur === question.correct) {
                score++;
            }
        } else if (question.type === 'multiple') {
            if (reponseUtilisateur && tableauxEgaux(reponseUtilisateur.sort(), question.correct.sort())) {
                score++;
            }
        }
    });
    
    afficherResultats(score);
}
function tableauxEgaux(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

function afficherResultats(score) {
    const pourcentage = (score / quizData.length) * 100;
    
    formQuiz.classList.add('hidden');
    resultatsQuiz.classList.remove('hidden');
    
    document.getElementById('scoreFinal').textContent = `Score : ${score} / ${quizData.length} (${pourcentage.toFixed(1)}%)`;
    let message = '';
    let classeMessage = '';
    
    if (pourcentage >= 90) {
        message = "🏆 Incroyable ! Tu es un véritable Nakama de l'équipage ! Ton niveau de connaissance est digne du Roi des Pirates ! ⚓";
        classeMessage = 'excellent';
    } else if (pourcentage >= 75) {
        message = "🌟 Excellent ! Tu navigues comme un vrai membre de l'équipage des Chapeaux de Paille ! Continue comme ça, futur pirate ! 🏴‍☠️";
        classeMessage = 'good';
    } else if (pourcentage >= 60) {
        message = "👍 Bien joué ! Tu connais déjà beaucoup de choses sur One Piece. Encore un peu d'entraînement et tu seras prêt pour le Grand Line ! 🌊";
        classeMessage = 'average';
    } else if (pourcentage >= 40) {
        message = "📚 Pas mal ! Tu as encore du chemin à parcourir, mais continue à suivre les aventures de Luffy et son équipage ! ⛵";
        classeMessage = 'below-average';
    } else {
        message = "🎯 Tu débutes dans l'univers de One Piece ! N'hésite pas à revoir les épisodes et à retenter ta chance. L'aventure ne fait que commencer ! 🗺️";
        classeMessage = 'needs-improvement';
    }
    const elemMsgScore = document.getElementById('msgScore');
    elemMsgScore.textContent = message;
    elemMsgScore.className = `message ${classeMessage}`;
    afficherRevueReponses();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function afficherRevueReponses() {
    const contRevue = document.getElementById('contRevue');
    let html = '';
    
    quizData.forEach((question, index) => {
        const reponseUtilisateur = reponsesUtilisateur[index];
        let estCorrecte = false;
        let texteReponseUtilisateur = '';
        let texteReponseCorrecte = '';
        
        if (question.type === 'single') {
            estCorrecte = reponseUtilisateur === question.correct;
            texteReponseUtilisateur = reponseUtilisateur !== null ? question.options[reponseUtilisateur] : 'Aucune réponse';
            texteReponseCorrecte = question.options[question.correct];
        } else if (question.type === 'multiple') {
            estCorrecte = reponseUtilisateur && tableauxEgaux(reponseUtilisateur.sort(), question.correct.sort());
            texteReponseUtilisateur = reponseUtilisateur && reponseUtilisateur.length > 0 
                ? reponseUtilisateur.map(i => question.options[i]).join(', ')
                : 'Aucune réponse';
            texteReponseCorrecte = question.correct.map(i => question.options[i]).join(', ');
        }
        
        const classeStatut = estCorrecte ? 'correct' : 'incorrect';
        const iconeStatut = estCorrecte ? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-times-circle"></i>';
        html += `
            <div class="review-item ${classeStatut}">
                <h4>
                    ${iconeStatut}
                    Question ${index + 1}: ${question.question}
                </h4>
                <p><strong>Votre réponse :</strong> ${texteReponseUtilisateur}</p>
                ${!estCorrecte ? `<p><strong>Réponse correcte :</strong> ${texteReponseCorrecte}</p>` : ''}
                <p class="explanation"><i class="fas fa-info-circle"></i> ${question.explanation}</p>
            </div>
        `;
    });
    
    contRevue.innerHTML = html;
}

function recommencerQuiz() {
    indexQuestionActuelle = 0;
    reponsesUtilisateur = new Array(quizData.length).fill(null);
    quizDemarre = false;
    resultatsQuiz.classList.add('hidden');
    introQuiz.classList.remove('hidden');
    barreProgression.style.width = '0%';
    texteProgression.textContent = 'Progression : 0 / 15';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', initQuiz);

console.log('🏴‍☠️ One Piece Quiz initialized successfully! ⚓');