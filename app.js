document.addEventListener('DOMContentLoaded', () => {
    const dbMessage = document.getElementById('dbMessage');
    const errorBox = document.getElementById('errorBox');

    // Hardcoded credentials for public access
    const url = 'https://oknpalxafrgyybvficey.supabase.co';
    const key = 'sb_publishable_vH1a2oqdE8gWZscfTT6bnQ_PrwW4py5';

    function showError(message) {
        errorBox.textContent = message;
        errorBox.classList.add('show');
    }

    function hideError() {
        errorBox.classList.remove('show');
    }

    async function connectToSupabase() {
        hideError();

        try {
            if (!window.supabase) {
                throw new Error("Supabase library not loaded. Check internet connection.");
            }

            const supabase = window.supabase.createClient(url, key);

            const { data, error } = await supabase
                .from('hello_world')
                .select('message')
                .limit(1);

            if (error) throw error;

            if (data && data.length > 0) {
                dbMessage.textContent = data[0].message;
                dbMessage.classList.add('gradient-text');
            } else {
                dbMessage.textContent = 'No data found in the hello_world table.';
                dbMessage.style.fontSize = '1.2rem';
                dbMessage.classList.remove('gradient-text');
            }

        } catch (err) {
            console.error(err);
            showError(err.message || "Failed to connect to Supabase");
            dbMessage.textContent = 'Failed to load data.';
            dbMessage.classList.remove('gradient-text');
        }
    }

    // Automatically connect on page load
    connectToSupabase();
});
