document.querySelectorAll('.btnBadge').forEach(btn => {
    btn.addEventListener('click', () => {
        const badge = btn.parentElement.querySelector('.copied-badge')
        badge.classList.add("show")
        setTimeout(() => {
        badge.classList.remove("show");  
    }, 1000);
    })
})

