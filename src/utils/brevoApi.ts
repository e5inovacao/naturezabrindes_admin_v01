import { API_ENDPOINTS } from '../constants';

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
    content: string; // base64 sem prefixo data:
  }>;
}

interface BrevoResponse {
  messageId: string;
}

/**
 * Envia um e-mail através da API de backend, que por sua vez utiliza o Brevo.
 * Isso mantém a chave da API segura no servidor.
 */
export const sendEmailWithBrevo = async (emailData: BrevoEmailData): Promise<BrevoResponse> => {
  try {
    // Validar se o array 'to' não está vazio e contém emails válidos
    if (!emailData.to || emailData.to.length === 0) {
      throw new Error('Lista de destinatários não pode estar vazia');
    }

    // Filtrar emails válidos (não vazios e com formato básico de email)
    const validRecipients = emailData.to.filter(recipient =>
      recipient.email &&
      recipient.email.trim() !== '' &&
      recipient.email.includes('@')
    );

    if (validRecipients.length === 0) {
      throw new Error('Nenhum email válido encontrado na lista de destinatários');
    }

    // Chamar o backend em vez da API do Brevo diretamente
    const response = await fetch(API_ENDPOINTS.sendEmail, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...emailData,
        to: validRecipients,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `Erro ao enviar e-mail: ${response.status}`);
    }

    const { data } = await response.json();
    return data as BrevoResponse;
  } catch (error) {
    console.error('Erro ao enviar email via Backend/Brevo:', error);
    throw error;
  }
};

export type { BrevoEmailData, BrevoResponse };