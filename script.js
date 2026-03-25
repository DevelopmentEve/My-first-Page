const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbxFPkZbmMOe7M-FAQjYKpOda39BBrql9CGNltEPg1GzPoydC1suVQVM7WzC8qODuxGT/exec";

function enviarAGoogle() {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje');

    if (!nombre || !email) {
        mensaje.innerText = "⚠️ Por favor, llena todos los campos.";
        return;
    }

    mensaje.innerText = "⏳ Enviando...";

    fetch(URL_GOOGLE_SCRIPT, {
        method: 'POST',
        mode: 'no-cors', 
        cache: 'no-cache',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre, email: email })
    })
    .then(() => {
        mensaje.innerText = "✅ ¡Datos guardados en el Excel!";
        document.getElementById('nombre').value = "";
        document.getElementById('email').value = "";
    })
    .catch(error => {
        mensaje.innerText = "❌ Hubo un error.";
        console.error(error);
    });
}