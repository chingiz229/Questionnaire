const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);

    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const city = data.get("city");
    const about = data.get("about");

    const telegram = data.get("telegram");
    const vk = data.get("vk");
    const inst = data.get("instagram");

    result.innerHTML = `
        <h3>Ваши данные:</h3>
        <p><strong>Имя:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Телефон:</strong> ${phone}</p>
        <p><strong>Город:</strong> ${city}</p>
        <p><strong>О себе:</strong> ${about}</p>

        <h4>Контакты:</h4>
        ${telegram ? `<p><strong>Telegram:</strong> <a href="https://t.me/${telegram.replace('@','')}" target="_blank">@${telegram.replace('@','')}</a></p>` : ''}
        ${vk ? `<p><strong>VK:</strong> <a href="${vk}" target="_blank">${vk}</a></p>` : ''}
        ${inst ? `<p><strong>Instagram:</strong> ${inst}</p>` : ''}
    `;

    result.classList.remove("hidden");
    form.reset();
});
