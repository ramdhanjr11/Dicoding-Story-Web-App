function generateStoryItem(data) {
  return `
        <div class="story-item" data-id="${data.id}" tabindex="0" role="button" aria-label="Buka cerita ${data.name}">
            <img class="story-image" src="${data.photoUrl}" alt="story-image-${data.id}">
            <div class="story-content">
                <p>${data.description}</p>
                <p>${data.name} - 6 Januari 2022</p>
            </div>
        </div>
    `;
}

export { generateStoryItem };
