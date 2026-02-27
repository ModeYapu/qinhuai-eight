// Generate lady cards
function renderLadies() {
    const grid = document.getElementById('ladiesGrid');
    
    ladiesData.forEach(lady => {
        const card = document.createElement('div');
        card.className = 'lady-card';
        card.onclick = () => openModal(lady.id);
        
        card.innerHTML = `
            <div class="name">${lady.name}</div>
            <div class="birth-death">${lady.birthDeath}</div>
            <div class="tagline">"${lady.tagline}"</div>
            <div class="preview">${lady.preview}</div>
            <div class="click-hint">点击查看详情 →</div>
        `;
        
        grid.appendChild(card);
    });
}

// Open modal with lady details
function openModal(ladyId) {
    const lady = ladiesData.find(l => l.id === ladyId);
    if (!lady) return;
    
    const modalBody = document.getElementById('modalBody');
    
    let poemsHtml = '';
    if (lady.poems && lady.poems.length > 0) {
        poemsHtml = lady.poems.map(poem => `
            <div class="poem">
                <div class="poem-title">${poem.title}</div>
                <div class="poem-content">${poem.content}</div>
            </div>
        `).join('');
    }
    
    let factsHtml = '';
    if (lady.facts && lady.facts.length > 0) {
        factsHtml = `
            <div class="modal-section">
                <h3>📜 轶事典故</h3>
                <ul style="padding-left: 20px; line-height: 2;">
                    ${lady.facts.map(fact => `<li>${fact}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="modal-name">${lady.name}</div>
        <div class="modal-years">${lady.birthDeath}</div>
        
        <div class="modal-section">
            <h3>📖 生平</h3>
            <p>${lady.story.replace(/\n\n/g, '</p><p>')}</p>
        </div>
        
        ${poemsHtml ? `
        <div class="modal-section">
            <h3>🌸 诗词</h3>
            ${poemsHtml}
        </div>
        ` : ''}
        
        ${factsHtml}
    `;
    
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Initialize
renderLadies();
