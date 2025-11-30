document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.video-listing-card');

    const setPlaying = (card, on) => {
        const media = card.querySelector('.video-listing-card__media');
        const btn   = card.querySelector('.video-listing--card__btn');
        if (media) media.classList.toggle('is-playing', on);     // постер
        if (btn) {
            btn.classList.toggle('is-playing', on);                // иконка play/pause
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
    };

    // Инициализация обработчиков для каждой карточки
    cards.forEach(card => {
        const video = card.querySelector('.video-listing-video');
        const btn   = card.querySelector('.video-listing--card__btn');
        if (!video || !btn) return;

        btn.addEventListener('click', async () => {
            if (video.paused) {
                try { await video.play(); } catch (e) { console.warn('Видео не воспроизвелось:', e); }
            } else {
                video.pause();
            }
        });

        // Клик по самому видео — тоже toggle (можно убрать, если не нужно)
        video.addEventListener('click', () => btn.click());

        video.addEventListener('play',  () => setPlaying(card, true));
        video.addEventListener('pause', () => setPlaying(card, false));
        video.addEventListener('ended', () => setPlaying(card, false));
    });

    // === ВАЖНО: «мьютекс» — при старте одного видео паузим все остальные ===
    document.addEventListener('play', (e) => {
        if (!e.target.classList.contains('video-listing-video')) return;

        cards.forEach(card => {
            const v = card.querySelector('.video-listing-video');
            if (v && v !== e.target && !v.paused) {
                v.pause();
            }
            // синхронизируем визуальное состояние
            const isCurrent = (v === e.target);
            const media = card.querySelector('.video-listing-card__media');
            const btn   = card.querySelector('.video-listing--card__btn');
            if (media) media.classList.toggle('is-playing', isCurrent && !v.paused);
            if (btn) {
                const playing = isCurrent && !v.paused;
                btn.classList.toggle('is-playing', playing);
                btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
            }
        });
    }, true); // <-- обязательно capture=true, чтобы ловить play на <video>
});