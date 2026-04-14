document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('dealershipUrl');
    const saveBtn = document.getElementById('saveBtn');
    const statusMessage = document.getElementById('statusMessage');
    const urlDisplay = document.getElementById('urlDisplay');

    // Load saved URL from localStorage on page load
    loadSavedUrl();

    // Save URL on button click
    saveBtn.addEventListener('click', saveUrl);

    // Allow saving with Enter key
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveUrl();
        }
    });

    function saveUrl() {
        let url = urlInput.value.trim();

        // Clear previous messages
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';

        // Validate URL
        if (!url) {
            statusMessage.textContent = 'Please enter a URL';
            statusMessage.className = 'status-message error';
            return;
        }

        // Auto-convert to HTTPS if no protocol specified
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }

        // Basic URL validation
        try {
            new URL(url);
        } catch (e) {
            statusMessage.textContent = 'Please enter a valid URL (e.g., example.com)';
            statusMessage.className = 'status-message error';
            return;
        }

        // Show loading state
        statusMessage.textContent = 'Saving...';
        statusMessage.className = 'status-message loading';
        saveBtn.disabled = true;

        // Simulate API call (in real app, this would be a backend request)
        setTimeout(() => {
            // Save to localStorage
            localStorage.setItem('dealershipUrl', url);

            // Show success message
            statusMessage.textContent = '✓ Dealership URL saved successfully';
            statusMessage.className = 'status-message success';
            saveBtn.disabled = false;

            // Display the saved URL
            displaySavedUrl(url);

            // Clear success message after 3 seconds
            setTimeout(() => {
                statusMessage.textContent = '';
                statusMessage.className = 'status-message';
            }, 3000);
        }, 500);
    }

    function loadSavedUrl() {
        const savedUrl = localStorage.getItem('dealershipUrl');

        if (savedUrl) {
            urlInput.value = savedUrl;
            displaySavedUrl(savedUrl);
        }
    }

    function displaySavedUrl(url) {
        urlDisplay.innerHTML = `
            <p>Current Dealership URL:</p>
            <a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>
        `;
    }
});
