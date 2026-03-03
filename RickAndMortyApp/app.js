/**
 * Rick and Morty Character Explorer
 * A web application that fetches and displays character data from Rick and Morty API
 */

const API_BASE_URL = 'https://rickandmortyapi.com/api';

let allCharacters = [];
let currentPage = 1;
let totalPages = 1;
let currentFilter = {
    status: '',
    species: '',
    name: ''
};

// DOM Elements
const characterGrid = document.getElementById('characterGrid');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const statusFilter = document.getElementById('statusFilter');
const speciesFilter = document.getElementById('speciesFilter');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const resultCount = document.getElementById('resultCount');
const retryBtn = document.getElementById('retryBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    fetchCharacters();
    setupEventListeners();
});

// Set up all event listeners
function setupEventListeners() {
    // Search button click
    searchBtn.addEventListener('click', handleSearch);
    
    // Enter key in search input
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Filter changes
    statusFilter.addEventListener('change', handleFilterChange);
    speciesFilter.addEventListener('change', handleFilterChange);
    
    // Pagination
    prevBtn.addEventListener('click', () => navigatePage(-1));
    nextBtn.addEventListener('click', () => navigatePage(1));
    
    // Retry button
    retryBtn.addEventListener('click', () => fetchCharacters());
}

// Fetch characters from the API
async function fetchCharacters() {
    showLoading();
    hideError();
    
    try {
        // Fetch first page of characters
        const response = await fetch(`${API_BASE_URL}/character?page=${currentPage}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        
        allCharacters = data.results;
        totalPages = data.info.pages;
        
        applyFilters();
        updatePagination();
        displayCharacters(allCharacters);
        
        resultCount.textContent = `Showing ${allCharacters.length} of ${data.info.count} characters`;
        hideLoading();
        
    } catch (error) {
        console.error('Error fetching characters:', error);
        showError();
    }
}

// Handle search functionality
function handleSearch() {
    currentFilter.name = searchInput.value.toLowerCase().trim();
    currentPage = 1;
    applyFilters();
}

// Handle filter changes
function handleFilterChange() {
    currentFilter.status = statusFilter.value;
    currentFilter.species = speciesFilter.value;
    currentPage = 1;
    applyFilters();
}

// Apply filters to the character list
function applyFilters() {
    let filtered = [...allCharacters];
    
    // Filter by name
    if (currentFilter.name) {
        filtered = filtered.filter(char => 
            char.name.toLowerCase().includes(currentFilter.name)
        );
    }
    
    // Filter by status
    if (currentFilter.status) {
        filtered = filtered.filter(char => 
            char.status.toLowerCase() === currentFilter.status.toLowerCase()
        );
    }
    
    // Filter by species
    if (currentFilter.species) {
        filtered = filtered.filter(char => 
            char.species.toLowerCase().includes(currentFilter.species.toLowerCase())
        );
    }
    
    displayCharacters(filtered);
    resultCount.textContent = `Found ${filtered.length} characters`;
    
    if (filtered.length === 0) {
        characterGrid.innerHTML = '<p class="no-results">No characters found matching your criteria.</p>';
    }
}

// Display characters in the grid
function displayCharacters(characters) {
    characterGrid.innerHTML = '';
    
    characters.forEach((character, index) => {
        const card = createCharacterCard(character, index);
        characterGrid.appendChild(card);
    });
}

// Create a character card element
function createCharacterCard(character, index) {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const statusClass = getStatusClass(character.status);
    
    card.innerHTML = `
        <div class="character-image-container">
            <img src="${character.image}" alt="${character.name}" class="character-image" loading="lazy">
        </div>
        <div class="character-info">
            <h2 class="character-name">${character.name}</h2>
            <div class="character-details">
                <div class="detail-item">
                    <span class="label">Status:</span>
                    <span class="status-indicator ${statusClass}"></span>
                    ${character.status}
                </div>
                <div class="detail-item">
                    <span class="label">Species:</span>
                    ${character.species}
                </div>
                <div class="detail-item">
                    <span class="label">Type:</span>
                    ${character.type || 'Unknown'}
                </div>
                <div class="detail-item">
                    <span class="label">Gender:</span>
                    ${character.gender}
                </div>
                <div class="detail-item">
                    <span class="label">Origin:</span>
                    ${character.origin.name}
                </div>
                <div class="detail-item">
                    <span class="label">Location:</span>
                    ${character.location.name}
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Get status class for styling
function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case 'alive':
            return 'status-alive';
        case 'dead':
            return 'status-dead';
        default:
            return 'status-unknown';
    }
}

// Update pagination controls
function updatePagination() {
    pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Navigate to previous/next page
function navigatePage(direction) {
    currentPage += direction;
    fetchCharacters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show loading spinner
function showLoading() {
    loadingSpinner.style.display = 'block';
    characterGrid.style.display = 'none';
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.style.display = 'none';
    characterGrid.style.display = 'grid';
}

// Show error message
function showError() {
    hideLoading();
    errorMessage.style.display = 'block';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}
