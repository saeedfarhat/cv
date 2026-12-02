// Skill bars animation + filtering (skills.html)
const skills = document.querySelectorAll('.skill');
const filterButtons = document.querySelectorAll('.filters button[data-filter]');

function animateBars() {
    skills.forEach(skill => {
        if (skill.style.display !== 'none') {
            const bar = skill.querySelector('.bar span');
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = skill.dataset.level + '%';
            }, 50);
        }
    });
}

if (skills.length) {
    animateBars();

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            skills.forEach(skill => {
                const show = filter === 'all' || skill.dataset.cat === filter;
                skill.style.display = show ? 'block' : 'none';
            });
            animateBars();
        });
    });
}

// Expandable project cards (projects.html)
document.querySelectorAll('.card.expandable').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        const details = card.querySelector('.details');
        details.style.display = details.style.display === 'none' ? 'block' : 'none';
    });
});

// Tabs (security.html)
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        tabPanels.forEach(panel => {
            panel.style.display = panel.id === btn.dataset.tab ? 'block' : 'none';
        });
    });
});