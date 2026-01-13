// Telegram Bot мағлыўматлары
const TELEGRAM_BOT_TOKEN = 'ӨЗИҢИЗДИҢ_BOT_TOKEN_УСЫ_ЖЕРГЕ';
const TELEGRAM_CHAT_ID = 'ӨЗИҢИЗДИҢ_CHAT_ID_УСЫ_ЖЕРГЕ';

document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Форма жиберилгенде бет жаңаланбаўы ушын

    // Формадағы мағлыўматларды алыў
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;

    // Жиберилетуғын текст форматы
    const message = `
🆕 **ЖАҢА ЗАКАЗ (BARBERSHOP)**
━━━━━━━━━━━━━━━━━━
👤 **Клиент:** ${name}
📞 **Телефон:** ${phone}
✂️ **Хызмет:** ${service}
📅 **Ўақты:** ${date}
━━━━━━━━━━━━━━━━━━
    `;

    // Telegram API арқалы хабар жибериў
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;

    const data = {
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
    };

    // Түймени вақтынша тоқтатып турыў (екі мәрте басылмаўы ушын)
    const btn = document.querySelector('.submit-btn');
    btn.innerText = "ЖИБЕРИЛМЕКТЕ...";
    btn.disabled = true;

    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            alert("Рахмет! Сиздиң заказыңыз қабылланды. Тес арада сизге хабарласамыз.");
            document.getElementById('orderForm').reset(); // Форманы тазалаў
        } else {
            alert("Қәте жүз берди. Токен ямаса Chat ID қате болыўы мүмкин.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Интернет байланысын тексериңиз!");
    })
    .finally(() => {
        btn.innerText = "ТАСТЫЙЫҚЛАЎ";
        btn.disabled = false;
    });
});