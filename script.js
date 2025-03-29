import random from 'random';
import { projects } from './config.js';

const projectsContainer = document.getElementById('projects-container');
const modal = document.getElementById('project-details-modal');
const modalTitle = document.getElementById('modal-project-title');
const modalDetails = document.getElementById('modal-project-details');
const closeModalButton = modal.querySelector('.close-button');

function createProjectCard(project) {
    const card = document.createElement('div');
    card.classList.add('project-card');
    // Store project data directly on the element for easy access
    card.dataset.projectName = project.name;
    // Add more data attributes if needed, e.g., card.dataset.projectUrl = project.url;

    const title = document.createElement('h2');
    title.textContent = project.name;
    card.appendChild(title);

    const previewContainer = document.createElement('div');
    previewContainer.classList.add('project-preview');

    // Placeholder text initially
    const placeholderText = document.createElement('span');
    placeholderText.textContent = 'Loading preview...';
    previewContainer.appendChild(placeholderText);

    // Optionally add an iframe preview if a URL is provided
    if (project.url) {
        const iframe = document.createElement('iframe');
        iframe.src = project.url;
        iframe.title = `${project.name} Preview`;
        // Scale iframe content to fit the preview area (might need adjustment)
        const previewWidth = 250; // Match approx card width
        const previewHeight = 150; // Match preview container height
        // iframe.style.width = `${previewWidth * 2}px`; // Double size because of scale(0.5)
        // iframe.style.height = `${previewHeight * 2}px`;
        iframe.onload = () => {
             // Remove placeholder and show iframe once loaded
            placeholderText.style.display = 'none';
            iframe.style.visibility = 'visible';
        };
        iframe.onerror = () => {
            placeholderText.textContent = 'Preview unavailable';
        }
        previewContainer.appendChild(iframe);
    } else {
         placeholderText.textContent = 'No preview available';
    }

    card.appendChild(previewContainer);

    const progressContainer = document.createElement('div');
    progressContainer.classList.add('progress-bar-container');

    const progressBar = document.createElement('div');
    progressBar.classList.add('progress-bar');
    // Set a random progress value initially
    const randomProgress = random.int(10, 95); // Example: random progress between 10% and 95%
    progressBar.style.width = `${randomProgress}%`;
    progressBar.textContent = `${randomProgress}%`; // Optional: display percentage text
    progressBar.style.fontSize = '8px'; // Make text small
    progressBar.style.color = 'white';
    progressBar.style.textAlign = 'center';
    progressBar.style.lineHeight = '10px'; // Center text vertically


    progressContainer.appendChild(progressBar);
    card.appendChild(progressContainer);

    // Add click listener to open the modal
    card.addEventListener('click', () => openProjectDetails(project));

    return card;
}

function openProjectDetails(project) {
    modalTitle.textContent = `${project.name} - Details`;
    // Clear previous details and add placeholder content
    // (In the future, this will be populated with actual project data)
    modalDetails.innerHTML = `
        <p>Detailed information about <strong>${project.name}</strong> will be displayed here.</p>
        <p>Current Status: Placeholder</p>
        <p>Tasks:</p>
        <ul>
            <li>Placeholder Task 1</li>
            <li>Placeholder Task 2</li>
        </ul>
        <button>Example Action 1</button>
        <button>Example Action 2</button>
    `;
    modal.classList.add('show'); // Show the modal
}

function closeProjectDetails() {
     modal.classList.remove('show'); // Hide the modal
}

// Populate the dashboard
projects.forEach(project => {
    const projectCard = createProjectCard(project);
    projectsContainer.appendChild(projectCard);
});

// Add event listeners for closing the modal
closeModalButton.addEventListener('click', closeProjectDetails);
// Close modal if clicked outside the content area
modal.addEventListener('click', (event) => {
    if (event.target === modal) { // Check if the click is on the background overlay
        closeProjectDetails();
    }
});