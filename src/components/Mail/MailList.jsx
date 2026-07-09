import React from 'react';
import MailItem from './MailItem';
import { useMail } from '../../contexts/MailContext';
import LoadingSpinner from '../Common/LoadingSpinner';

const MailList = () => {
    const { getFilteredMails, currentFolder, selectedMail, loading } = useMail();
    const mails = getFilteredMails();

    const getFolderTitle = () => {
        const titles = {
            inbox: 'Входящие',
            starred: 'Избранное',
            sent: 'Отправленные',
            spam: 'Спам'
        };
        return titles[currentFolder] || 'Входящие';
    };

    const getFolderIcon = () => {
        const icons = {
            inbox: '📥',
            starred: '⭐',
            sent: '📤',
            spam: '🚫'
        };
        return icons[currentFolder] || '📧';
    };

    if (loading) {
        return (
            <div className="mail-list">
                <LoadingSpinner />
            </div>
        );
    }

    return (
        <div className="mail-list">
            <div className="mail-list-header">
                <h2>
                    <span>{getFolderIcon()}</span>
                    {getFolderTitle()}
                </h2>
                <span className="mail-count">{mails.length} писем</span>
            </div>

            <div className="mail-items">
                {mails.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📭</div>
                        <p>Нет писем в этой папке</p>
                        <p className="empty-state-sub">Все письма будут отображаться здесь</p>
                    </div>
                ) : (
                    mails.map(mail => (
                        <MailItem key={mail.id} mail={mail} />
                    ))
                )}
            </div>
        </div>
    );
};

export default MailList;