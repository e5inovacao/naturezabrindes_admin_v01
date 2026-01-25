import express from 'express';
import type { Request, Response } from 'express';

const router = express.Router();

interface BrevoEmailData {
    to: Array<{ email: string; name?: string }>;
    subject: string;
    htmlContent: string;
    textContent?: string;
    sender?: { name: string; email: string };
    attachment?: Array<{
        content: string;
        name: string;
    }>;
    inlineImages?: Array<{
        name: string;
        content: string;
    }>;
}

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

router.post('/', async (req: Request, res: Response) => {
    try {
        const emailData: BrevoEmailData = req.body;

        // Get API Key from environment variables (Backend)
        const BREVO_API_KEY = process.env.BREVO_API_KEY || process.env.VITE_BREVO_API_KEY;

        if (!BREVO_API_KEY) {
            console.error('BREVO_API_KEY not found in environment variables');
            return res.status(500).json({
                success: false,
                message: 'Configuração do servidor incompleta: Chave da API Brevo não encontrada.'
            });
        }

        if (!emailData.to || emailData.to.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Lista de destinatários não pode estar vazia'
            });
        }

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
            return res.status(response.status).json({
                success: false,
                message: `Erro na API do Brevo: ${errorData.message || 'Erro desconhecido'}`,
                error: errorData
            });
        }

        const result = await response.json();
        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Error sending email via backend:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno ao enviar e-mail',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});

export default router;
