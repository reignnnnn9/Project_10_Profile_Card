const profileCard = document.getElementById('profile-card');
const main = document.getElementById('main');
const output = document.getElementById('output');

let updateCount = 0;

document.getElementById('update-card').addEventListener('click', updateCard);
document.getElementById('toggle-theme').addEventListener('click', toggleTheme);

// When "Update Card" is clicked, update the name, title, and bio with input values
// Use textContent for safe text updates
// Clear input fields after updating
// Handle empty inputs gracefully
function updateCard() {
    const nameInput = document.getElementById('name-input');
    const titleInput = document.getElementById('title-input');
    const bioInput = document.getElementById('bio-input');

    const nameValue = nameInput.value.trim();
    const titleValue = titleInput.value.trim();
    const bioValue = bioInput.value.trim();

    const nameField = document.getElementById('profile-name');
    const titleField = document.getElementById('profile-title');
    const bioField = document.getElementById('profile-bio');

    if (!nameValue && !titleValue && !bioValue) {
        logOutput('Update unsuccessful, please enter name, title, and bio.');
        return;
    }
    if (nameValue) nameField.textContent = nameValue;
    if (titleValue) titleField.textContent = titleValue;
    if (bioValue) bioField.textContent = bioValue;

    nameInput.value = '';
    titleInput.value = '';
    bioInput.value = '';
    updateCounter();
    logOutput('Profile updated successfully.');
};

// Toggle between light and dark themes when "Toggle Theme" is clicked
// Use CSS classes or direct style manipulation
// Update background color, text color, and border color
function toggleTheme() {
    profileCard.classList.toggle('dark-mode');
    main.classList.toggle('dark-mode');
    if (profileCard.classList.contains('dark-mode')) {
        profileCard.style.backgroundColor = 'black';
        profileCard.style.color = 'white';
        main.style.backgroundColor = 'black';
        main.style.color = 'white';
        logOutput('Switched to dark theme.')
    } else {
        profileCard.style.backgroundColor = 'white';
        profileCard.style.color = 'black';
        main.style.backgroundColor = 'white';
        main.style.color = 'black';
        logOutput('Switched to light theme.')
    }
};

// Add a counter showing how many times the card has been updated
// Display the counter below the bio
// Only show the counter after the first update
function updateCounter() {
    if (updateCard) {
        updateCount++;
        logOutput(`Updates made: ${updateCount}`)
    }
};

function logOutput(message) {
    const timestamp = new Date().toLocaleTimeString();
    output.innerHTML = output.innerHTML + '<p>[' + timestamp + '] ' + message + '</p>';
    output.scrollTop = output.scrollHeight;
};
