// ==UserScript==
// @name         Авто-отклик hh.ru (универсальный) с логами
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  На страницах отклика или вакансии: жмёт подтверждение переезда (если есть), через 5 сек закрывает вкладку
// @author       You
// @match        https://hh.ru/applicant/vacancy_response*
// @match        https://hh.ru/vacancy/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    console.log('=== Tampermonkey скрипт запущен ===', window.location.href);

    let closed = false;

    function closeTab() {
        if (closed) return;
        closed = true;
        console.log('Закрываем вкладку через 5 секунд...');
        setTimeout(() => {
            console.log('Пытаемся закрыть вкладку...');
            window.close();
            // Проверяем, закрылась ли вкладка (если нет, выводим предупреждение)
            setTimeout(() => {
                if (!window.closed) {
                    console.warn('Вкладка не закрылась. Возможно, браузер заблокировал window.close()');
                }
            }, 100);
        }, 5000);
    }

    function handleConfirmButton(button) {
        if (closed) return;
        console.log('Нажимаем кнопку подтверждения переезда');
        button.click();
        closeTab();
    }

    // Проверяем, есть ли кнопка сразу
    const existingButton = document.querySelector('[data-qa="relocation-warning-confirm"]');
    if (existingButton) {
        console.log('Кнопка найдена сразу');
        handleConfirmButton(existingButton);
    } else {
        console.log('Кнопки нет, начинаем наблюдение');
        const observer = new MutationObserver(() => {
            const button = document.querySelector('[data-qa="relocation-warning-confirm"]');
            if (button) {
                console.log('Кнопка появилась во время наблюдения');
                observer.disconnect();
                handleConfirmButton(button);
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });

        // Если через 5 секунд кнопка так и не появилась, закрываем вкладку без нажатия
        setTimeout(() => {
            observer.disconnect();
            if (!closed) {
                console.log('Кнопка подтверждения не найдена за 5 секунд, закрываем вкладку');
                closeTab();
            }
        }, 5000);
    }
})();