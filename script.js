import random from 'random';
import { projects } from './config.js';

const projectsContainer = document.getElementById('projects-container');

function createProjectCard(project) {
    const card = document.createElement('div');
    card.classList.add('project-card');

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

    return card;
}

// Populate the dashboard
projects.forEach(project => {
    const projectCard = createProjectCard(project);
    projectsContainer.appendChild(projectCard);
});

