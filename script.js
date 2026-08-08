document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.getElementById('profile-img');
    const profilePlaceholder = document.getElementById('profile-placeholder');

    if (profileImg && profilePlaceholder) {
        profileImg.addEventListener('error', () => {
            profileImg.style.display = 'none';
            profilePlaceholder.style.display = 'block';
        });
    }
});