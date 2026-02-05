// Initialize Supabase
const supabaseUrl = 'https://xqkvlbqjquhcjdqqenve.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhxa3ZsYnFqcXVoY2pkcXFlbnZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxNzQ4NjUsImV4cCI6MjA4NTc1MDg2NX0.3JnTudepCzMDThGWHQYopoXQ5roDwSc9SHlDTsxreXI';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

console.log('Supabase Initialized');

// Tea of the Day Logic (Coming Soon)
async function loadTeaOfTheDay() {
    const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('is_special', true)
        .limit(1);

    const container = document.getElementById('tea-of-day-container');

    if (error || !data || data.length === 0) {
        container.innerHTML = '<p style="text-align:center; color: #888;">ယနေ့အတွက် အထူးအစီအစဉ် မရှိသေးပါ။</p>';
        return;
    }

    const item = data[0];
    container.innerHTML = `
        <div class="card" style="max-width: 600px; margin: 0 auto; text-align: center; border: 2px solid var(--accent-color);">
            <div style="background: var(--accent-color); color: white; padding: 5px;">TEA OF THE DAY</div>
            <img src="${item.image_url}" alt="${item.name_mm}" style="height: 300px;">
            <h3>${item.name_mm}</h3>
            <p>${item.description_mm}</p>
            <p style="font-weight: bold; font-size: 1.2rem; color: var(--accent-color);">${item.price} Ks</p>
            <a href="order.html" class="btn">မှာယူရန်</a>
        </div>
    `;
}

// Load special item on homepage
if (document.getElementById('tea-of-day-container')) {
    loadTeaOfTheDay();
}

/* --- UX Improvements --- */

// 1. Mobile Menu Toggle
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.classList.toggle('active');
}

// 2. Active Link Highlighter
function highlightActiveLink() {
    const links = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

// 3. Skeleton Loader Generator
function getSkeletonHTML(count = 3) {
    return Array(count).fill(0).map(() => `
        <div class="specialty-row" style="opacity: 0.7;">
            <div class="skeleton specialty-img"></div>
            <div class="specialty-info" style="width: 100%;">
                <div class="skeleton skeleton-text" style="width: 60%;"></div>
                <div class="skeleton skeleton-text" style="width: 40%;"></div>
            </div>
        </div>
    `).join('');
}

// Init UX
document.addEventListener('DOMContentLoaded', () => {
    highlightActiveLink();
});
