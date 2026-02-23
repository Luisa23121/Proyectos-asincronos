const nodemailer = require('nodemailer');

async function iniciarEnvio() {
    try {
        // Crear cuenta de prueba en Ethereal
        const testAccount = await nodemailer.createTestAccount();
        console.log('📧 Cuenta de prueba creada:', testAccount.user);

        const transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false, // true para 465, false para 587
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });

        const listaCorreos = [
            "destinatario1@ejemplo.com",
            "destinatario2@ejemplo.com",
            "destinatario3@ejemplo.com"
        ];

        console.log(`Iniciando envío de ${listaCorreos.length} correos...`);
        const inicio = Date.now();

        async function enviarEmail(destinatario) {
            try {
                const info = await transporter.sendMail({
                    from: '"Mi Empresa" <' + testAccount.user + '>',
                    to: destinatario,
                    subject: "Prueba de envío masivo",
                    text: "Contenido de prueba",
                    html: "<b>Contenido HTML</b>"
                });
                console.log(`✅ Enviado a: ${destinatario}`);
                console.log("🔗 URL para ver el correo:", nodemailer.getTestMessageUrl(info));
                return { exito: true };
            } catch (error) {
                console.log(`❌ Error con ${destinatario}: ${error.message}`);
                return { exito: false };
            }
        }

        const promesas = listaCorreos.map(correo => enviarEmail(correo));
        const resultados = await Promise.all(promesas);

        const exitos = resultados.filter(r => r.exito).length;
        console.log(`\n--- Proceso terminado en ${(Date.now() - inicio) / 1000} s ---`);
        console.log(`Enviados: ${exitos}  |  Fallos: ${resultados.length - exitos}`);
    } catch (error) {
        console.error('Error al crear la cuenta de prueba:', error);
    }
}

iniciarEnvio();