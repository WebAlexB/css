document.addEventListener('DOMContentLoaded', () => {
    const btn   = document.querySelector('.js-play');
    const sound = document.querySelector('.js-sound');
    const audio = document.querySelector('.audio-tag');

    if (!btn || !audio) return;

    btn.addEventListener('click', async () => {
        if (audio.paused) {
            try {
                await audio.play();
                btn.classList.add('is-playing');
                sound.classList.add('is-playing');
            } catch (e) {
                console.warn('Не удалось воспроизвести аудио:', e);
            }
        } else {
            audio.pause();
            btn.classList.remove('is-playing');
            sound.classList.remove('is-playing');
        }
    });

    // Сброс класса по окончании трека (опционально)
    audio.addEventListener('ended', () => {
        btn.classList.remove('is-playing');
    });
});