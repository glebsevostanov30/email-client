import React from 'react';
import { ArrowLeft, Star, Trash2, Archive, Reply, Forward, Printer } from 'lucide-react';
import { useMail } from '../../contexts/MailContext';
import { render } from '@react-email/render';
import WelcomeEmail from '../../templates/WelcomeEmail';
import NotificationEmail from '../../templates/NotificationEmail';
import NewsletterEmail from '../../templates/NewsletterEmail';

const MailView = () => {
    const { selectedMail, setSelectedMail, toggleStar, deleteMail, moveToFolder } = useMail();

    if (!selectedMail) {
        return (
            <div className="mail-view empty">
                <div className="empty-state-icon">📧</div>
                <p>Выберите письмо для просмотра</p>
                <p className="empty-state-sub">Нажмите на письмо в списке слева</p>
            </div>
        );
    }

    const formatFullDate = (dateString) => {
        return new Date(dateString).toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const renderEmailTemplate = (template, props) => {
        const templates = {
            welcome: WelcomeEmail,
            notification: NotificationEmail,
            newsletter: NewsletterEmail,
        };
        const Component = templates[template];
        if (!Component) return <p>{selectedMail.body}</p>;
        return <Component {...props} />;
    };

    const getTemplateProps = () => {
        const common = {
            username: selectedMail.to?.split('@')[0] || 'Пользователь',
            year: new Date().getFullYear(),
        };

        switch (selectedMail.template) {
            case 'welcome':
                return { ...common, loginLink: 'https://yourapp.com/login' };
            case 'notification':
                return {
                    ...common,
                    notificationTitle: selectedMail.subject,
                    notificationMessage: selectedMail.body,
                    actionLink: 'https://yourapp.com/notifications',
                    actionText: 'Посмотреть',
                };
            case 'newsletter':
                return {
                    ...common,
                    title: selectedMail.subject,
                    articles: [
                        {
                            title: 'Статья 1',
                            description: selectedMail.body,
                            link: '#',
                        },
                    ],
                };
            default:
                return common;
        }
    };

    return (
        <div className="mail-view">
            <div className="mail-view-header">
                <button className="back-btn" onClick={() => setSelectedMail(null)}>
                    <ArrowLeft size={20} />
                </button>
                <h3>{selectedMail.subject}</h3>
                <div className="view-actions">
                    <button onClick={() => toggleStar(selectedMail.id)}>
                        <Star size={20} fill={selectedMail.starred ? 'gold' : 'none'} />
                    </button>
                    <button onClick={() => moveToFolder(selectedMail.id, 'archive')}>
                        <Archive size={20} />
                    </button>
                    <button onClick={() => {
                        deleteMail(selectedMail.id);
                        setSelectedMail(null);
                    }}>
                        <Trash2 size={20} />
                    </button>
                </div>
            </div>

            <div className="mail-view-meta">
                <div className="sender">
                    <div className="sender-name">
                        <strong>{selectedMail.from}</strong>
                        {selectedMail.template && (
                            <span className="template-badge">
                {selectedMail.template === 'welcome' && '👋 Приветствие'}
                                {selectedMail.template === 'notification' && '🔔 Уведомление'}
                                {selectedMail.template === 'newsletter' && '📰 Новости'}
              </span>
                        )}
                    </div>
                    <span className="recipient">Кому: {selectedMail.to}</span>
                </div>
                <span className="date">{formatFullDate(selectedMail.date)}</span>
            </div>

            <div className="mail-view-body">
                {selectedMail.template ? (
                    <div className="email-template-preview">
                        {renderEmailTemplate(selectedMail.template, getTemplateProps())}
                    </div>
                ) : (
                    selectedMail.body.split('\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                    ))
                )}
            </div>

            <div className="mail-view-footer">
                <button className="reply-btn">
                    <Reply size={16} />
                    Ответить
                </button>
                <button className="forward-btn">
                    <Forward size={16} />
                    Переслать
                </button>
                <button className="print-btn">
                    <Printer size={16} />
                    Печать
                </button>
            </div>
        </div>
    );
};

export default MailView;