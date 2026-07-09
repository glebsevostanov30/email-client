import axios from 'axios';
import { render } from '@react-email/render';
import WelcomeEmail from '../templates/WelcomeEmail';
import NotificationEmail from '../templates/NotificationEmail';
import NewsletterEmail from '../templates/NewsletterEmail';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

class EmailService {
    // Отправка письма с использованием React Email шаблона
    async sendTemplateEmail(templateName, templateProps, recipient) {
        try {
            // Выбираем шаблон
            let TemplateComponent;
            switch (templateName) {
                case 'welcome':
                    TemplateComponent = WelcomeEmail;
                    break;
                case 'notification':
                    TemplateComponent = NotificationEmail;
                    break;
                case 'newsletter':
                    TemplateComponent = NewsletterEmail;
                    break;
                default:
                    throw new Error('Unknown template');
            }

            // Рендерим шаблон в HTML
            const html = await render(<TemplateComponent {...templateProps} />);

            // Отправляем на бэкенд
            const response = await apiClient.post('/email/send', {
                to: recipient,
                subject: templateProps.subject || 'Email from YourApp',
                htmlBody: html,
                templateName,
            });

            return response.data;
        } catch (error) {
            console.error('Error sending email:', error);
            throw error;
        }
    }

    // Отправка обычного письма (без шаблона)
    async sendPlainEmail(to, subject, htmlBody) {
        try {
            const response = await apiClient.post('/email/send', {
                to,
                subject,
                htmlBody,
            });
            return response.data;
        } catch (error) {
            console.error('Error sending email:', error);
            throw error;
        }
    }

    // Получение списка писем (для почтового клиента)
    async getEmails(folder = 'inbox') {
        try {
            const response = await apiClient.get(`/emails/${folder}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching emails:', error);
            throw error;
        }
    }

    // Получение конкретного письма
    async getEmailById(id) {
        try {
            const response = await apiClient.get(`/emails/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching email:', error);
            throw error;
        }
    }

    // Отметка письма как прочитанного
    async markAsRead(id) {
        try {
            const response = await apiClient.patch(`/emails/${id}/read`);
            return response.data;
        } catch (error) {
            console.error('Error marking email as read:', error);
            throw error;
        }
    }

    // Удаление письма
    async deleteEmail(id) {
        try {
            const response = await apiClient.delete(`/emails/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting email:', error);
            throw error;
        }
    }

    // Перемещение письма в папку
    async moveEmail(id, folder) {
        try {
            const response = await apiClient.patch(`/emails/${id}/move`, { folder });
            return response.data;
        } catch (error) {
            console.error('Error moving email:', error);
            throw error;
        }
    }
}

export default new EmailService();