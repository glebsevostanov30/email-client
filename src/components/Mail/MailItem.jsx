import React from 'react';
import { Star, Trash2, Archive, MailOpen, Mail } from 'lucide-react';
import { useMail } from '../../contexts/MailContext';

const MailItem = ({ mail }) => {
    const { setSelectedMail, toggleStar, deleteMail, moveToFolder, markAsRead } = useMail();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;

        if (diff < 86400000) {
            return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
        }
        return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
    };

    const handleClick = () => {
        if (!mail.read) markAsRead(mail.id);
        setSelectedMail(mail);
    };

    const getTemplateIcon = () => {
        const icons = {
            welcome: '👋',
            notification: '🔔',
            newsletter: '📰',
        };
        return icons[mail.template] || '📧';
    };

    return (
        <div
            className={`mail-item ${!mail.read ? 'unread' : ''}`}
            onClick={handleClick}
        >
            <div className="mail-item-checkbox">
                <input type="checkbox" onClick={(e) => e.stopPropagation()} />
            </div>

            <button
                className="star-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    toggleStar(mail.id);
                }}
            >
                <Star size={18} fill={mail.starred ? 'gold' : 'none'} />
            </button>

            <div className="mail-item-from">
                <span className="template-icon">{getTemplateIcon()}</span>
                {mail.from}
            </div>

            <div className="mail-item-subject">
                <span className="subject-text">{mail.subject}</span>
                <span className="subject-preview">- {mail.body.slice(0, 50)}...</span>
                {!mail.read && <span className="unread-badge">Новое</span>}
            </div>

            <div className="mail-item-date">{formatDate(mail.date)}</div>

            <div className="mail-item-actions">
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        moveToFolder(mail.id, mail.folder === 'inbox' ? 'archive' : 'inbox');
                    }}
                >
                    <Archive size={16} />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        deleteMail(mail.id);
                    }}
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </div>
    );
};

export default MailItem;