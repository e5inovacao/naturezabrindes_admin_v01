export const onRequestPost = async (context) => {
    const { request, env } = context;

    try {
        const emailData = await request.json();

        // No Cloudflare, usamos a API da Brevo (HTTP) pois portas SMTP (465/587) são frequentemente bloqueadas ou instáveis
        // Recupere a chave da API das variáveis de ambiente
        const BREVO_API_KEY = env.VITE_BREVO_API_KEY || env.BREVO_API_KEY;

        if (!BREVO_API_KEY) {
            console.error('BREVO_API_KEY not found in environment variables');
            return new Response(JSON.stringify({
                success: false,
                message: 'Configuração incompleta: Chave da API Brevo não encontrada no Cloudflare. Adicione VITE_BREVO_API_KEY nas configurações.'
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

        const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

        // Formatar payload para Brevo
        const brevoPayload = {
            sender: emailData.sender || {
                name: 'Natureza Brindes',
                email: 'orcamentos@naturezabrindes.com.br' // Deve ser um remetente validado na Brevo
            },
            to: emailData.to, // Brevo aceita array de objetos {email, name}
            subject: emailData.subject,
            htmlContent: emailData.htmlContent,
            textContent: emailData.textContent || emailData.htmlContent.replace(/<[^>]*>/g, ''),
        };

        // Adicionar anexos se houver
        if (emailData.attachment && emailData.attachment.length > 0) {
            brevoPayload.attachment = emailData.attachment.map(att => ({
                name: att.name,
                content: att.content // Base64
            }));
        }

        // Adicionar imagens inline se houver (Brevo trata como attachment com Content-ID se formatado corretamente, 
        // mas a API simples aceita 'attachment' genérico. Para inline real, a API v3 usa estrutura específica, 
        // mas vamos mandar como anexo simples para garantir entrega ou verificar docs da Brevo para inline)
        // Simplificação: juntar inlineImages aos attachments para garantir que cheguem
        if (emailData.inlineImages && emailData.inlineImages.length > 0) {
            if (!brevoPayload.attachment) brevoPayload.attachment = [];
            emailData.inlineImages.forEach(img => {
                brevoPayload.attachment.push({
                    name: img.name,
                    content: img.content,
                    // Brevo API v3 suporta contentId? A documentação diz que sim, mas via headers complexos ou mime.
                    // Vamos enviar simples por enquanto para evitar erros 400.
                });
            });
        }

        const response = await fetch(BREVO_API_URL, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'api-key': BREVO_API_KEY,
            },
            body: JSON.stringify(brevoPayload),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Brevo API Error:', errorData);
            return new Response(JSON.stringify({
                success: false,
                message: `Erro na API do Brevo: ${errorData.message || 'Erro desconhecido'}`,
                error: errorData
            }), {
                status: response.status,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const result = await response.json();
        return new Response(JSON.stringify({
            success: true,
            data: result
        }), {
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Error sending email via Cloudflare Function (Brevo):', error);
        return new Response(JSON.stringify({
            success: false,
            message: 'Erro interno ao enviar e-mail via API',
            error: error instanceof Error ? error.message : 'Unknown error'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
