import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

interface BrevoEmailData {
    to: Array<{ email: string; name?: string }>;
    cc?: Array<{ email: string; name?: string }>;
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

// Configuração do Transporter Zoho
const transporter = nodemailer.createTransport({
    host: process.env.VITE_SMTP_HOST || "smtp.zoho.com",
    port: parseInt(process.env.VITE_SMTP_PORT || "465"),
    secure: process.env.VITE_SMTP_SECURE === "true", // true for 465
    auth: {
        user: process.env.VITE_SMTP_USER,
        pass: process.env.VITE_SMTP_PASS
    }
});

router.post('/', async (req: Request, res: Response) => {
    try {
        const emailData: BrevoEmailData = req.body;

        if (!emailData.to || emailData.to.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Lista de destinatários não pode estar vazia'
            });
        }

        // Preparar anexos
        const attachments = [];

        // Anexos normais
        if (emailData.attachment) {
            emailData.attachment.forEach(att => {
                attachments.push({
                    filename: att.name,
                    content: Buffer.from(att.content, 'base64')
                });
            });
        }

        // Imagens inline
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
        const toAddress = emailData.to.map(r => r.name ? `"${r.name}" <${r.email}>` : r.email).join(', ');
        
        // Formatar CC
        let ccAddress = undefined;
        if (emailData.cc && emailData.cc.length > 0) {
            ccAddress = emailData.cc.map(r => r.name ? `"${r.name}" <${r.email}>` : r.email).join(', ');
        }

        const mailOptions = {
            from: '"Natureza Brindes" <vendas04@naturezabrindes.com.br>',
            to: toAddress,
            cc: ccAddress,
            subject: emailData.subject,
            html: emailData.htmlContent,
            text: emailData.textContent || emailData.htmlContent.replace(/<[^>]*>/g, ''),
            attachments: attachments
        };

        const info = await transporter.sendMail(mailOptions);

        console.log('Message sent: %s', info.messageId);

        res.json({
            success: true,
            data: { messageId: info.messageId }
        });
    } catch (error) {
        console.error('Error sending email via SMTP:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno ao enviar e-mail via SMTP',
            error: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});

export default router;
