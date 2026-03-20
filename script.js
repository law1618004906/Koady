// User Profile Data (simulating a backend)
let userData = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Software developer passionate about creating intuitive user experiences.',
    website: 'https://johndoe.dev',
    picture: 'https://via.placeholder.com/150'
};

// DOM Elements
const viewMode = document.getElementById('viewMode');
const editMode = document.getElementById('editMode');
const editBtn = document.getElementById('editBtn');
const cancelBtn = document.getElementById('cancelBtn');
const successMessage = document.getElementById('successMessage');
const profilePicture = document.getElementById('profilePicture');
const pictureInput = document.getElementById('pictureInput');
const pictureOverlay = document.getElementById('pictureOverlay');

// Display Elements
const displayName = document.getElementById('displayName');
const displayEmail = document.getElementById('displayEmail');
const displayPhone = document.getElementById('displayPhone');
const displayLocation = document.getElementById('displayLocation');
const displayBio = document.getElementById('displayBio');
const displayWebsite = document.getElementById('displayWebsite');

// Input Elements
const inputName = document.getElementById('inputName');
const inputEmail = document.getElementById('inputEmail');
const inputPhone = document.getElementById('inputPhone');
const inputLocation = document.getElementById('inputLocation');
const inputBio = document.getElementById('inputBio');
const inputWebsite = document.getElementById('inputWebsite');

// Error Message Elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const websiteError = document.getElementById('websiteError');

// Bio Character Counter
const bioCount = document.getElementById('bioCount');

// Initialize the page
function init() {
    updateDisplay();
    attachEventListeners();
}

// Update display mode with current user data
function updateDisplay() {
    displayName.textContent = userData.name;
    displayEmail.textContent = userData.email;
    displayPhone.textContent = userData.phone || 'Not provided';
    displayLocation.textContent = userData.location || 'Not provided';
    displayBio.textContent = userData.bio || 'No bio provided';
    displayWebsite.textContent = userData.website || 'Not provided';
    profilePicture.src = userData.picture;
}

// Populate edit form with current data
function populateEditForm() {
    inputName.value = userData.name;
    inputEmail.value = userData.email;
    inputPhone.value = userData.phone || '';
    inputLocation.value = userData.location || '';
    inputBio.value = userData.bio || '';
    inputWebsite.value = userData.website || '';
    updateBioCount();
}

// Switch to edit mode
function enterEditMode() {
    populateEditForm();
    viewMode.style.display = 'none';
    editMode.style.display = 'block';
    clearErrors();
}

// Switch to view mode
function exitEditMode() {
    viewMode.style.display = 'block';
    editMode.style.display = 'none';
    clearErrors();
}

// Clear all error messages
function clearErrors() {
    nameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    websiteError.textContent = '';
}

// Validate form inputs
function validateForm() {
    let isValid = true;
    clearErrors();

    // Validate name
    if (inputName.value.trim().length < 2) {
        nameError.textContent = 'Name must be at least 2 characters long';
        isValid = false;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inputEmail.value.trim())) {
        emailError.textContent = 'Please enter a valid email address';
        isValid = false;
    }

    // Validate phone (optional, but if provided must be valid)
    if (inputPhone.value.trim()) {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(inputPhone.value.trim()) || inputPhone.value.trim().length < 10) {
            phoneError.textContent = 'Please enter a valid phone number';
            isValid = false;
        }
    }

    // Validate website (optional, but if provided must be valid)
    if (inputWebsite.value.trim()) {
        try {
            new URL(inputWebsite.value.trim());
        } catch (e) {
            websiteError.textContent = 'Please enter a valid URL';
            isValid = false;
        }
    }

    // Validate bio length
    if (inputBio.value.length > 500) {
        isValid = false;
    }

    return isValid;
}

// Update bio character count
function updateBioCount() {
    const count = inputBio.value.length;
    bioCount.textContent = `${count}/500`;
    bioCount.style.color = count > 500 ? '#e74c3c' : '#999';
}

// Show success message
function showSuccessMessage() {
    successMessage.style.display = 'block';
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Save profile changes
function saveProfile(e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    // Update userData object
    userData.name = inputName.value.trim();
    userData.email = inputEmail.value.trim();
    userData.phone = inputPhone.value.trim();
    userData.location = inputLocation.value.trim();
    userData.bio = inputBio.value.trim();
    userData.website = inputWebsite.value.trim();

    // Update display and switch to view mode
    updateDisplay();
    exitEditMode();
    showSuccessMessage();

    // In a real application, you would send this data to a backend server
    console.log('Profile updated:', userData);
}

// Handle profile picture change
function handlePictureChange(e) {
    const file = e.target.files[0];
    if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size must be less than 5MB');
            return;
        }

        // Create a FileReader to preview the image
        const reader = new FileReader();
        reader.onload = function(event) {
            userData.picture = event.target.result;
            profilePicture.src = event.target.result;
            showSuccessMessage();
        };
        reader.readAsDataURL(file);

        // In a real application, you would upload this to a server
        console.log('Profile picture updated');
    }
}

// Attach event listeners
function attachEventListeners() {
    // Edit button
    editBtn.addEventListener('click', enterEditMode);

    // Cancel button
    cancelBtn.addEventListener('click', exitEditMode);

    // Form submit
    editMode.addEventListener('submit', saveProfile);

    // Bio character counter
    inputBio.addEventListener('input', updateBioCount);

    // Profile picture change
    pictureOverlay.addEventListener('click', () => pictureInput.click());
    profilePicture.addEventListener('click', () => pictureInput.click());
    pictureInput.addEventListener('change', handlePictureChange);

    // Real-time validation feedback
    inputName.addEventListener('blur', function() {
        if (inputName.value.trim().length > 0 && inputName.value.trim().length < 2) {
            nameError.textContent = 'Name must be at least 2 characters long';
        } else {
            nameError.textContent = '';
        }
    });

    inputEmail.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (inputEmail.value.trim() && !emailRegex.test(inputEmail.value.trim())) {
            emailError.textContent = 'Please enter a valid email address';
        } else {
            emailError.textContent = '';
        }
    });

    inputPhone.addEventListener('blur', function() {
        if (inputPhone.value.trim()) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(inputPhone.value.trim()) || inputPhone.value.trim().length < 10) {
                phoneError.textContent = 'Please enter a valid phone number';
            } else {
                phoneError.textContent = '';
            }
        } else {
            phoneError.textContent = '';
        }
    });

    inputWebsite.addEventListener('blur', function() {
        if (inputWebsite.value.trim()) {
            try {
                new URL(inputWebsite.value.trim());
                websiteError.textContent = '';
            } catch (e) {
                websiteError.textContent = 'Please enter a valid URL';
            }
        } else {
            websiteError.textContent = '';
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
