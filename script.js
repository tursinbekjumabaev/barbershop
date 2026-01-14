// MAǴLIWMATLAR
const TELEGRAM_BOT_TOKEN = '8575306820:AAHjHfO3UIe_HxfU_cmOnB2stv4oC-l_Iuw';
const TELEGRAM_CHAT_ID = '6062268694';

// MODAL FUNKCIYALARI
const modal = document.getElementById("allBarbersModal");
const btn = document.getElementById("openModal");
const span = document.getElementsByClassName("close-btn")[0];

btn.onclick = () => modal.style.display = "block";
span.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

// BARBERXANANI SAYLAW
function selectShop(name) {
    document.getElementById('selectedShop').value = name;
    modal.style.display = "none";
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// TELEGRAMǴA JIBERIW
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const shop = document.getElementById('selectedShop').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;

    const message = `✂️ JAŃA ZAKAZ\n👤 Klient: ${name}\n📞 Tel: ${phone}\n🏢 Barberxana: ${shop}\n🛠 Xızmet: ${service}\n📅 Waqtı: ${date.replace('T', ' ')}`;

    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.innerText = "JIBERILMEKTE...";
    submitBtn.disabled = true;

    fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            alert("✅ Zakaz jiberildi! Botqa kirip tekseriń.");
            this.reset();
        } else {
            alert("❌ Qáte! Botqa kirip /start basqanıńızdı tekseriń.");
        }
    })
    .catch(() => alert("Baylanıs qátesi!"))
    .finally(() => {
        submitBtn.innerText = "ТАСТЫЙЫҚЛАЎ";
        submitBtn.disabled = false;
    });
});