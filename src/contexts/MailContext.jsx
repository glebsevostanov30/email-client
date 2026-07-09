import React, { createContext, useContext, useState, useEffect } from 'react';
import emailService from '../services/emailService.jsx';

const MailContext = createContext();

const initialMails = [
    {
        id: 1,
        from: 'john.doe@example.com',
        to: 'you@example.com',
        subject: 'Добро пожаловать в наш сервис!',
        body: 'Здравствуйте! Рады приветствовать вас в нашем сервисе...',
        date: new Date(Date.now() - 3600000).toISOString(),
        read: false,
        starred: false,
        folder: 'inbox',
        template: 'welcome',
    },
    {
        id: 2,
        from: 'alice@work.com',
        to: 'you@example.com',
        subject: 'Уведомление о новом проекте',
        body: 'Вам назначен новый проект...',
        date: new Date(Date.now() - 86400000).toISOString(),
        read: true,
        starred: true,
        folder: 'inbox',
        template: 'notification',
    },
    {
        id: 3,
        from: 'newsletter@example.com',
        to: 'you@example.com',
        subject: 'Новости месяца: Июнь 2026',
        body: 'Дорогой пользователь, вот что нового...',
        date: new Date(Date.now() - 172800000).toISOString(),
        read: false,
        starred: false,
        folder: 'inbox',
        template: 'newsletter',
    },
];

export const MailProvider = ({ children }) => {
    const [mails, setMails] = useState(() => {
        const saved = localStorage.getItem('mails');
        return saved ? JSON.parse(saved) : initialMails;
    });
    const [selectedMail, setSelectedMail] = useState(null);
    const [currentFolder, setCurrentFolder] = useState('inbox');
    const [searchQuery, setSearchQuery] = useState('');
    const [isComposeOpen, setIsComposeOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedTemplate, setSelectedTemplate] = useState('welcome');

    useEffect(() => {
        localStorage.setItem('mails', JSON.stringify(mails));
    }, [mails]);

    // Загрузка писем с сервера
    const loadEmails = async (folder) => {
        setLoading(true);
        try {
            const data = await emailService.getEmails(folder);
            setMails(data);
            setError(null);
        } catch (err) {
            setError('Не удалось загрузить письма');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Отправка письма с шаблоном
    const sendTemplateEmail = async (templateName, templateProps, recipient) => {
        setLoading(true);
        try {
            await emailService.sendTemplateEmail(templateName, templateProps, recipient);

            // Добавляем письмо в список (опционально)
            const newMail = {
                id: Date.now(),
                from: import.meta.env.VITE_EMAIL_FROM || 'noreply@yourapp.com',
                to: recipient,
                subject: templateProps.subject || 'Email from YourApp',
                body: templateProps.message || 'Письмо отправлено через шаблон',
                date: new Date().toISOString(),
                read: true,
                starred: false,
                folder: 'sent',
                template: templateName,
            };

            setMails(prev => [newMail, ...prev]);
            setError(null);
            setIsComposeOpen(false);
            return { success: true };
        } catch (err) {
            setError('Не удалось отправить письмо');
            console.error(err);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    };

    const addMail = (newMail) => {
        setMails(prev => [{
            id: Date.now(),
            ...newMail,
            read: false,
            starred: false,
            folder: 'inbox',
            date: new Date().toISOString()
        }, ...prev]);
    };

    const deleteMail = (id) => {
        setMails(prev => prev.filter(mail => mail.id !== id));
        if (selectedMail?.id === id) setSelectedMail(null);
    };

    const toggleStar = (id) => {
        setMails(prev => prev.map(mail =>
            mail.id === id ? { ...mail, starred: !mail.starred } : mail
        ));
    };

    const markAsRead = (id) => {
        setMails(prev => prev.map(mail =>
            mail.id === id ? { ...mail, read: true } : mail
        ));
    };

    const moveToFolder = (id, folder) => {
        setMails(prev => prev.map(mail =>
            mail.id === id ? { ...mail, folder } : mail
        ));
    };

    const getFilteredMails = () => {
        let filtered = mails.filter(mail => mail.folder === currentFolder);

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(mail =>
                mail.subject.toLowerCase().includes(query) ||
                mail.from.toLowerCase().includes(query) ||
                mail.body.toLowerCase().includes(query)
            );
        }

        return filtered;
    };

    const getTemplatePreview = (templateName, props = {}) => {
        const templates = {
            welcome: WelcomeEmail,
            notification: NotificationEmail,
            newsletter: NewsletterEmail,
        };
        const Component = templates[templateName];
        return Component ? <Component {...props} /> : null;
    };

    return (
        <MailContext.Provider value={{
            mails,
            selectedMail,
            setSelectedMail,
            currentFolder,
            setCurrentFolder,
            searchQuery,
            setSearchQuery,
            isComposeOpen,
            setIsComposeOpen,
            loading,
            error,
            selectedTemplate,
            setSelectedTemplate,
            addMail,
            deleteMail,
            toggleStar,
            markAsRead,
            moveToFolder,
            getFilteredMails,
            sendTemplateEmail,
            loadEmails,
            getTemplatePreview,
        }}>
            {children}
        </MailContext.Provider>
    );
};

export const useMail = () => {
    const context = useContext(MailContext);
    if (!context) {
        throw new Error('useMail must be used within MailProvider');
    }
    return context;
};