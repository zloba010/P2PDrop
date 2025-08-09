// Голосовой поиск
const startVoiceSearch = async () => {
    if (!("webkitSpeechRecognition" in window)) return alert("Ваш браузер не поддерживает голосовой ввод.");

    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'ru-RU';
    recognition.interimResults = true;
    recognition.continuous = false;

    let searchInput = document.querySelector('input[name="text"]');

    recognition.onresult = event => {
        let result = event.results[event.resultIndex][0].transcript.trim();
        searchInput.value = result;
        searchInput.form.submit(); // Отправляем форму после завершения диктовки
    };

    try {
        await recognition.start();
    } catch(err) {
        console.error(`Ошибка распознавания речи: ${err}`);
    }
};