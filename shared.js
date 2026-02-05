// Initialize Supabase (shared across all pages)
const supabaseUrl = 'https://xqkvlbqjquhcjdqqenve.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhxa3ZsYnFqcXVoY2pkcXFlbnZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxNzQ4NjUsImV4cCI6MjA4NTc1MDg2NX0.3JnTudepCzMDThGWHQYopoXQ5roDwSc9SHlDTsxreXI';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

console.log('Supabase Initialized');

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

// 4. Dark Mode Toggle
function toggleDarkMode() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';

    if (isDark) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Initialize dark mode from localStorage
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

// Init UX on page load
document.addEventListener('DOMContentLoaded', () => {
    highlightActiveLink();
    initDarkMode();
});
