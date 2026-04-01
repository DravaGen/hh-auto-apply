
while (document.querySelector('[data-qa="pager-next"]')) {

    const wanted = [
        /backend/i,
        /бекенд/i,
        /python/i,
        /frontend/i,
        /фронтенд/i,
        /full\s*-?\s*stack/i,
        /fullstack/i,
    ];

    const vacancies = [...document.querySelectorAll('[data-qa="serp-item__title-text"]')];

    const all_vacancy = vacancies.map(el => {
        const title = el.textContent.trim();
        const link = el.closest('a').href;
        const button = el.closest('[data-qa="vacancy-serp__vacancy"]')
            .querySelector('[data-qa="vacancy-serp__vacancy_response"]') || {};
        const button_href = button.href || null;

        const match = wanted.some(r => r.test(title));
        return { title, link, match, button, button_href };
    });
    const vacancy = all_vacancy.filter(v => v.match && v.button_href)
    for (let i = 0; i < vacancy.length; i++) {
        window.open(vacancy[i].button_href, '_blank');
        await new Promise(resolve => setTimeout(resolve, 1500));
    }

    document.querySelector('[data-qa="pager-next"]').click()
}
