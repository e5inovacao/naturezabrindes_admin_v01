export const onRequestPost = async (context) => {
    const { request, env } = context;

    try {
        const emailData = await request.json();

        // Get API Key from environment variables (Cloudflare Pages)
        // Note: You must set BREVO_API_KEY in Cloudflare Pages Dashboard -> Settings -> Environment variables
        const BREVO_API_KEY = env.BREVO_API_KEY || env.VITE_BREVO_API_KEY;

        if (!BREVO_API_KEY) {
            console.error('BREVO_API_KEY not found in environment variables');
            return new Response(JSON.stringify({
                success: false,
                message: 'Configuração do servidor incompleta: Chave da API Brevo não encontrada no Cloudflare.'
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

        const response = await fetch(BREVO_API_URL, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'api-key': BREVO_API_KEY,
            },
            body: JSON.stringify({
                sender: emailData.sender || {
                    name: 'Natureza Brindes',
                    email: 'orcamentos@naturezabrindes.com.br'
                },
                to: emailData.to,
                subject: emailData.subject,
                htmlContent: emailData.htmlContent,
                textContent: emailData.textContent || emailData.htmlContent.replace(/<[^>]*>/g, ''),
                ...(emailData.attachment && { attachment: emailData.attachment }),
                ...(emailData.inlineImages && { inlineImages: emailData.inlineImages }),
            }),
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
        console.error('Error sending email via Cloudflare Function:', error);
        return new Response(JSON.stringify({
            success: false,
            message: 'Erro interno ao enviar e-mail',
            error: error instanceof Error ? error.message : 'Unknown error'
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
};
