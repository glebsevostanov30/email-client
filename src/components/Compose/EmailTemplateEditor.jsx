import React, { useState } from 'react';
import { useMail } from '../../contexts/MailContext';
import { Eye, Code, Send, X, ChevronDown } from 'lucide-react';
import { render } from '@react-email/render';
import WelcomeEmail from '../../templates/WelcomeEmail';
import NotificationEmail from '../../templates/NotificationEmail';
import NewsletterEmail from '../../templates/NewsletterEmail';

const EmailTemplateEditor = ({ onClose }) => {
    const { sendTemplateEmail, selectedTemplate, setSelectedTemplate } = useMail();

    const [formData, setFormData] = useState({
        to: '',
        subject: '',
        username: 'Пользователь',
        message: '',
        loginLink: 'https://yourapp.com/login',
        notificationTitle: 'Новое уведомление',
        notificationMessage: 'У вас есть новое уведомление',
        actionLink: 'https://yourapp.com/action',
        actionText: 'Посмотреть',
        title: 'Новости месяца',
        articles: [
            { title: 'Статья 1', description: 'Описание статьи 1', link: '#' },
            { title: 'Статья 2', description: 'Описание статьи 2', link: '#' },
            { title: 'Статья 3', description: 'Описание статьи 3', link: '#' },
        ],
    });

    const [previewMode, setPreviewMode] = useState('edit'); // 'edit' | 'preview'
    const [sending, setSending] = useState(false);

    const templates = {
        welcome: {
            name: 'Приветствие',
            icon: '👋',
            component: WelcomeEmail,
            fields: ['username', 'loginLink'],
        },
        notification: {
            name: 'Уведомление',
            icon: '🔔',
            component: NotificationEmail,
            fields: ['username', 'notificationTitle', 'notificationMessage', 'actionLink', 'actionText'],
        },
        newsletter: {
            name: 'Новости',
            icon: '📰',
            component: NewsletterEmail,
            fields: ['username', 'title', 'articles'],
        },
    };

    const getTemplateComponent = () => {
        return templates[selectedTemplate]?.component || WelcomeEmail;
    };

    const getTemplateProps = () => {
        const props = { ...formData };
        if (selectedTemplate === 'newsletter') {
            props.articles = formData.articles;
        }
        return props;
    };

    const handleFieldChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleArticleChange = (index, field, value) => {
        setFormData(prev => {
            const newArticles = [...prev.articles];
            newArticles[index] = { ...newArticles[index], [field]: value };
            return { ...prev, articles: newArticles };
        });
    };

    const addArticle = () => {
        setFormData(prev => ({
            ...prev,
            articles: [
                ...prev.articles,
                { title: 'Новая статья', description: 'Описание', link: '#' }
            ]
        }));
    };

    const removeArticle = (index) => {
        setFormData(prev => ({
            ...prev,
            articles: prev.articles.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.to) {
            alert('Введите адрес получателя');
            return;
        }

        setSending(true);
        try {
            const result = await sendTemplateEmail(
                selectedTemplate,
                getTemplateProps(),
                formData.to
            );

            if (result.success) {
                onClose();
            } else {
                alert('Ошибка при отправке: ' + result.error);
            }
        } catch (error) {
            alert('Ошибка при отправке');
        } finally {
            setSending(false);
        }
    };

    const renderFields = () => {
        const fields = templates[selectedTemplate]?.fields || [];

        return fields.map(field => {
            switch (field) {
                case 'username':
                    return (
                        <div key={field} className="form-group">
                            <label>Имя пользователя</label>
                            <input
                                type="text"
                                value={formData.username}
                                onChange={(e) => handleFieldChange('username', e.target.value)}
                                placeholder="Введите имя"
                            />
                        </div>
                    );
                case 'loginLink':
                    return (
                        <div key={field} className="form-group">
                            <label>Ссылка для входа</label>
                            <input
                                type="url"
                                value={formData.loginLink}
                                onChange={(e) => handleFieldChange('loginLink', e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                    );
                case 'notificationTitle':
                    return (
                        <div key={field} className="form-group">
                            <label>Заголовок уведомления</label>
                            <input
                                type="text"
                                value={formData.notificationTitle}
                                onChange={(e) => handleFieldChange('notificationTitle', e.target.value)}
                                placeholder="Введите заголовок"
                            />
                        </div>
                    );
                case 'notificationMessage':
                    return (
                        <div key={field} className="form-group">
                            <label>Текст уведомления</label>
                            <textarea
                                value={formData.notificationMessage}
                                onChange={(e) => handleFieldChange('notificationMessage', e.target.value)}
                                placeholder="Введите текст уведомления"
                                rows={4}
                            />
                        </div>
                    );
                case 'actionLink':
                    return (
                        <div key={field} className="form-group">
                            <label>Ссылка для действия</label>
                            <input
                                type="url"
                                value={formData.actionLink}
                                onChange={(e) => handleFieldChange('actionLink', e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                    );
                case 'actionText':
                    return (
                        <div key={field} className="form-group">
                            <label>Текст кнопки</label>
                            <input
                                type="text"
                                value={formData.actionText}
                                onChange={(e) => handleFieldChange('actionText', e.target.value)}
                                placeholder="Нажмите здесь"
                            />
                        </div>
                    );
                case 'title':
                    return (
                        <div key={field} className="form-group">
                            <label>Заголовок рассылки</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => handleFieldChange('title', e.target.value)}
                                placeholder="Введите заголовок"
                            />
                        </div>
                    );
                case 'articles':
                    return (
                        <div key={field} className="form-group">
                            <label>Статьи</label>
                            {formData.articles.map((article, index) => (
                                <div key={index} className="article-item">
                                    <input
                                        type="text"
                                        value={article.title}
                                        onChange={(e) => handleArticleChange(index, 'title', e.target.value)}
                                        placeholder="Название статьи"
                                    />
                                    <input
                                        type="text"
                                        value={article.description}
                                        onChange={(e) => handleArticleChange(index, 'description', e.target.value)}
                                        placeholder="Описание статьи"
                                    />
                                    <input
                                        type="url"
                                        value={article.link}
                                        onChange={(e) => handleArticleChange(index, 'link', e.target.value)}
                                        placeholder="Ссылка"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeArticle(index)}
                                        className="remove-article-btn"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                            <button type="button" onClick={addArticle} className="add-article-btn">
                                + Добавить статью
                            </button>
                        </div>
                    );
                default:
                    return null;
            }
        });
    };

    return (
        <div className="compose-modal">
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <h3>
                            {templates[selectedTemplate]?.icon} {templates[selectedTemplate]?.name}
                        </h3>
                        <div className="modal-header-actions">
                            <select
                                value={selectedTemplate}
                                onChange={(e) => setSelectedTemplate(e.target.value)}
                                className="template-select"
                            >
                                {Object.entries(templates).map(([key, template]) => (
                                    <option key={key} value={key}>
                                        {template.icon} {template.name}
                                    </option>
                                ))}
                            </select>
                            <div className="view-toggle">
                                <button
                                    className={previewMode === 'edit' ? 'active' : ''}
                                    onClick={() => setPreviewMode('edit')}
                                >
                                    <Code size={16} />
                                </button>
                                <button
                                    className={previewMode === 'preview' ? 'active' : ''}
                                    onClick={() => setPreviewMode('preview')}
                                >
                                    <Eye size={16} />
                                </button>
                            </div>
                            <button onClick={onClose} className="close-btn">
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Кому *</label>
                            <input
                                type="email"
                                value={formData.to}
                                onChange={(e) => setFormData(prev => ({ ...prev, to: e.target.value }))}
                                placeholder="email@example.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Тема</label>
                            <input
                                type="text"
                                value={formData.subject}
                                onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                                placeholder="Введите тему письма"
                            />
                        </div>

                        {previewMode === 'edit' ? (
                            <div className="template-fields">
                                {renderFields()}
                            </div>
                        ) : (
                            <div className="template-preview">
                                <div className="preview-container">
                                    {React.createElement(getTemplateComponent(), getTemplateProps())}
                                </div>
                            </div>
                        )}

                        <div className="modal-actions">
                            <button type="button" onClick={onClose} className="cancel-btn">
                                Отмена
                            </button>
                            <button type="submit" className="send-btn" disabled={sending}>
                                <Send size={18} />
                                {sending ? 'Отправка...' : 'Отправить'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmailTemplateEditor;