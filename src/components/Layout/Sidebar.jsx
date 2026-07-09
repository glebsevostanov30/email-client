import React from 'react';
import { Inbox, Star, Send, Trash2, Plus, FileText, Bell, Newspaper } from 'lucide-react';
import { useMail } from '../../contexts/MailContext';

const Sidebar = () => {
    const { currentFolder, setCurrentFolder, setIsComposeOpen } = useMail();

    const folders = [
        { id: 'inbox', label: 'Входящие', icon: Inbox, count: 3 },
        { id: 'starred', label: 'Избранное', icon: Star, count: 1 },
        { id: 'sent', label: 'Отправленные', icon: Send, count: 0 },
        { id: 'spam', label: 'Спам', icon: Trash2, count: 0 },
    ];

    const templates = [
        { id: 'welcome', label: 'Приветствие', icon: Bell },
        { id: 'notification', label: 'Уведомление', icon: FileText },
        { id: 'newsletter', label: 'Новости', icon: Newspaper },
    ];

    return (
        <div className="sidebar">
            <button className="compose-btn" onClick={() => setIsComposeOpen(true)}>
                <Plus size={20} />
                <span>Написать</span>
            </button>

            <nav className="folder-list">
                {folders.map(folder => {
                    const Icon = folder.icon;
                    return (
                        <button
                            key={folder.id}
                            className={`folder-item ${currentFolder === folder.id ? 'active' : ''}`}
                            onClick={() => setCurrentFolder(folder.id)}
                        >
                            <Icon size={20} />
                            <span>{folder.label}</span>
                            {folder.count > 0 && (
                                <span className="badge">{folder.count}</span>
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-divider" />

            <div className="template-list">
                <div className="template-list-header">Шаблоны</div>
                {templates.map(template => {
                    const Icon = template.icon;
                    return (
                        <button
                            key={template.id}
                            className="template-item"
                            onClick={() => {
                                setCurrentFolder('inbox');
                                setIsComposeOpen(true);
                            }}
                        >
                            <Icon size={16} />
                            <span>{template.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Sidebar;