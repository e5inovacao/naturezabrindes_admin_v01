import nodemailer from 'nodemailer';

export const onRequestPost = async (context) => {
    const { request, env } = context;

    try {
        const emailData = await request.json();

        // Validar credenciais SMTP
        const smtpConfig = {
            host: env.VITE_SMTP_HOST || 'smtp.zoho.com',
            port: parseInt(env.VITE_SMTP_PORT || '465'),
            secure: env.VITE_SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: env.VITE_SMTP_USER,
                pass: env.VITE_SMTP_PASS,
            },
        };

        if (!smtpConfig.auth.user || !smtpConfig.auth.pass) {
            console.error('SMTP Credentials not found in environment variables');
            return new Response(JSON.stringify({
                success: false,
                message: 'Configuração do servidor incompleta: Credenciais SMTP não encontradas no Cloudflare. Configure VITE_SMTP_USER e VITE_SMTP_PASS.'
            }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        if (!emailData.to || emailData.to.length === 0) {
            return new Response(JSON.stringify({
                success: false,
                message: 'Lista de destinatários não pode estar vazia'
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Criar transporter
        const transporter = nodemailer.createTransport(smtpConfig);

        // Preparar anexos se houver
        const attachments = [];
        if (emailData.attachment) {
            emailData.attachment.forEach(att => {
                attachments.push({
                    filename: att.name,
                    content: Buffer.from(att.content, 'base64')
                });
            });
        }
        if (emailData.inlineImages) {
            emailData.inlineImages.forEach(img => {
                attachments.push({
                    filename: img.name,
                    content: Buffer.from(img.content, 'base64'),
                    cid: img.name
                });
            });
        }

        // Formatar destinatários
        const toAddress = Array.isArray(emailData.to) 
            ? emailData.to.map(r => r.name ? `"${r.name}" <${r.email}>` : r.email).join(', ')
            : emailData.to;

        // Enviar e-mail
        const info = await transporter.sendMail({
            from: `"Natureza Brindes" <${smtpConfig.auth.user}>`,
            to: toAddress,
            subject: emailData.subject,
            html: emailData.htmlContent,
            text: emailData.textContent || emailData.htmlContent.replace(/<[^>]*>/g, ''),
            attachments: attachments
        });

        console.log('Message sent via Cloudflare SMTP:', info.messageId);

        return new Response(JSON.stringify({
            success: true,
            data: { messageId: info.messageId }
        }), {
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Error sending email via Cloudflare SMTP:', error);
        return new Response(JSON.stringify({
            success: false,
            message: 'Erro interno ao enviar e-mail via SMTP',
            error: error instanceof Error ? error.message : 'Unknown error'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
