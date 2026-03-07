// Love Game JavaScript

const questions = [
    {
        question: "Would you choose me , if we met again?",
        options: ["yes", "no"]
    },
    {
        question: "If we fight who should say sorry first?",
        options: ["Ajay", "Hepsi"]
    },
    {
        question: "Who is more romantic?",
        options: ["Ajay", "Hepsi"]
    },
    {
        question: "If we had to travel, what would you choose?",
        options: ["Mountains", "Beach"]
    },
    {
        question: "Will you stay with me forever?",
        options: ["yes", "no"]
    }
];

let currentQuestionIndex = 0;

function initGame() {
    currentQuestionIndex = 0;
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex < questions.length) {
        const question = questions[currentQuestionIndex];
        document.getElementById('questionText').textContent = question.question;

        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';

        question.options.forEach(option => {
            const label = document.createElement('label');
            label.className = 'option-label';
            label.innerHTML = `
                <input type="radio" name="answer" value="${option}" class="option-radio">
                <span class="option-text">${option}</span>
            `;
            optionsContainer.appendChild(label);
        });

        document.getElementById('questionContainer').style.display = 'block';
        document.getElementById('gameOver').style.display = 'none';
    } else {
        showGameOver();
    }
}

function showToaster(message, duration = 2000) {
    // Remove existing toaster if any
    const existingToaster = document.querySelector('.toaster');
    if (existingToaster) {
        existingToaster.remove();
    }

    // Create toaster element
    const toaster = document.createElement('div');
    toaster.className = 'toaster';
    toaster.textContent = message;

    // Add to page
    document.body.appendChild(toaster);

    // Show toaster
    setTimeout(() => toaster.classList.add('show'), 100);

    // Hide and remove after duration
    setTimeout(() => {
        toaster.classList.remove('show');
        setTimeout(() => toaster.remove(), 300);
    }, duration);
}

function handleAnswer(selectedOption) {
    const questionIndex = currentQuestionIndex;
    let message = '';
    let shouldProgress = true;

    switch(questionIndex) {
        case 0: // Would you choose me , if we met again?
            if (selectedOption === 'yes') {
                message = 'Thanks you my love 😗';
            } else {
                message = 'No you still have to choose me 😡';
                shouldProgress = false;
            }
            break;

        case 1: // If we fight who should say sorry first?
            if (selectedOption === 'Ajay') {
                message = 'I know always I should ask sorry first 🤣🤣';
            } else {
                message = 'It cant be...🤣🤣😮😮';
            }
            break;

        case 2: // Who is more romantic?
            if (selectedOption === 'Ajay') {
                message = 'You are lying you are the Romantic person always🤣🤣';
            } else {
                message = 'I know you are the Romantic person always💏🥰';
            }
            break;
            break;

        case 3: // If we had to travel, what would you choose?
            if (selectedOption === 'Mountains') {
                message = 'Will go to the Mountainsss for sure🌄';
            } else {
                message = 'Thats our favourite place🏄🏄‍♂️';
            }
            break;

        case 4: // Will you stay with me forever?
            if (selectedOption === 'yes') {
                // Normal progression to game over
                showGameOver();
                return;
            } else {
                message = 'There is no other choice 😡. Please stay with me forever🥹🥹🥹🥹 and press Yesss';
                shouldProgress = false;
            }
            break;
    }

    // Show the message
    showToaster(message);

    // Progress to next question if allowed
    if (shouldProgress) {
        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 2500); // Wait for toaster to disappear
    } else {
        // Clear selection for question 1 "No" case
        if (questionIndex === 0) {
            setTimeout(() => {
                document.querySelectorAll('input[name="answer"]').forEach(radio => radio.checked = false);
            }, 2500);
        }
    }
}

function showGameOver() {
    document.getElementById('questionContainer').style.display = 'none';
    document.getElementById('gameOver').style.display = 'block';
}

// Event listeners
document.addEventListener('change', (e) => {
    if (e.target.name === 'answer') {
        const selectedOption = e.target.value;
        handleAnswer(selectedOption);
    }
});

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', initGame);