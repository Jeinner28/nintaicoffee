document.addEventListener('DOMContentLoaded', () => {
    // Referencias al DOM
    const modal = document.getElementById('payment-modal');
    const btnInteresa = document.getElementById('btn-interesa');
    const spanClose = document.querySelector('.close-modal');
    
    // Pasos del formulario
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    
    // Botones
    const btnSiguiente = document.getElementById('btn-siguiente');
    const btnVolver = document.getElementById('btn-volver');
    const btnEnviar = document.getElementById('btn-enviar');
    
    // Elementos de pago
    const payCards = document.querySelectorAll('.pay-card');
    const paymentDetails = document.getElementById('payment-details');
    const bankInfo = document.getElementById('bank-info');
    const totalPriceInfo = document.getElementById('total-price');
    const refInput = document.getElementById('referencia');

    // Variables del curso
    const cursoNombre = "Barismo Básico";
    const precioUSD = 80;
    const tasaCambio = 600; // 600bs por cada $1
    let metodoSeleccionado = "";
    let montoFinalText = "";

    // Datos bancarios (Puedes personalizarlos)
    const datosBancos = {
        "Transferencia": "<strong>Banco:</strong> Banesco<br><strong>Cédula:</strong> V-12.345.678<br><strong>Cuenta:</strong> 0134-0000-00-0000000000<br><strong>Nombre:</strong> Nintai Coffee",
        "Pago movil": "<strong>Banco:</strong> Banesco<br><strong>Teléfono:</strong> 0412-8201516<br><strong>Cédula:</strong> V-12.345.678",
        "Zelle": "<strong>Correo Zelle:</strong> pagos@nintai.com<br><strong>Titular:</strong> Nintai LLC",
        "Zinli": "<strong>Correo Zinli:</strong> pagos@nintai.com",
        "Binance": "<strong>Pay ID:</strong> 123456789<br><strong>USDT (TRC20):</strong> TQxxxxxxxxxxxxxxxxx",
        "Paypal": "<strong>Correo PayPal:</strong> hola@nintai.com"
    };

    // 1. Abrir Modal
    btnInteresa.addEventListener('click', () => {
        modal.style.display = 'flex';
        // Reiniciar modal al abrir
        step1.style.display = 'block';
        step2.style.display = 'none';
        paymentDetails.style.display = 'none';
        payCards.forEach(c => c.classList.remove('active'));
    });

    // 2. Cerrar Modal
    spanClose.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // 3. Botón Siguiente (Validar campos)
    btnSiguiente.addEventListener('click', () => {
        const nombre = document.getElementById('nombre').value.trim();
        const cedula = document.getElementById('cedula').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const correo = document.getElementById('correo').value.trim();

        if(!nombre || !cedula || !telefono || !correo) {
            alert("Por favor, completa todos tus datos personales.");
            return;
        }

        step1.style.display = 'none';
        step2.style.display = 'block';
    });

    // 4. Botón Volver
    btnVolver.addEventListener('click', () => {
        step2.style.display = 'none';
        step1.style.display = 'block';
    });

    // 5. Seleccionar Método de Pago
    payCards.forEach(card => {
        card.addEventListener('click', () => {
            // Quitar clase active a todos y poner al seleccionado
            payCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            metodoSeleccionado = card.getAttribute('data-method');
            
            // Mostrar datos bancarios correspondientes
            bankInfo.innerHTML = datosBancos[metodoSeleccionado];

            // Calcular precio basado en moneda (VES o USD)
            if(metodoSeleccionado === "Transferencia" || metodoSeleccionado === "Pago movil") {
                const totalVES = precioUSD * tasaCambio;
                // Formatear a moneda VES
                montoFinalText = `${totalVES.toLocaleString('es-VE')} VES`;
            } else {
                montoFinalText = `$${precioUSD} USD`;
            }

            totalPriceInfo.textContent = montoFinalText;
            paymentDetails.style.display = 'block';
        });
    });

    // 6. Enviar a WhatsApp
    btnEnviar.addEventListener('click', () => {
        const referencia = refInput.value.trim();
        
        if(!referencia) {
            alert("Por favor, ingresa el número de referencia del pago realizado.");
            return;
        }

        const nombre = document.getElementById('nombre').value;
        const cedula = document.getElementById('cedula').value;
        const telefono = document.getElementById('telefono').value;
        const correo = document.getElementById('correo').value;

        // Construir mensaje para WhatsApp
        const numeroWhatsapp = "584128201516";
        const textoWP = `*¡Hola Nintai!* 👋%0AHe realizado el pago para mi inscripción.%0A%0A☕ *Curso Elegido:* ${cursoNombre}%0A👤 *Nombre y Apellido:* ${nombre}%0A🪪 *Cédula:* ${cedula}%0A📱 *Teléfono:* ${telefono}%0A📧 *Correo:* ${correo}%0A%0A💳 *Método de Pago:* ${metodoSeleccionado}%0A💰 *Monto Pagado:* ${montoFinalText}%0A🧾 *Referencia:* ${referencia}%0A%0A¡Quedo atento/a a su confirmación!`;

        const url = `https://api.whatsapp.com/send?phone=${numeroWhatsapp}&text=${textoWP}`;
        
        // Redirigir a WhatsApp
        window.open(url, '_blank');
        
        // Cerrar modal
        modal.style.display = 'none';
    });
});
