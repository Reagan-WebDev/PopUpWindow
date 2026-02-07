const submitBtn = document.getElementById('submitBtn');
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('closeBtn');

submitBtn.addEventListener('click', () => {
    popup.classList.add('show');

    // Auto-hide popup after 4 seconds
    setTimeout(() => {
        popup.classList.remove('show');
    }, 4000);
});

closeBtn.addEventListener('click', () => {
    popup.classList.remove('show');
});
