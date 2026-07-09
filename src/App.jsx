import React from 'react';
import { MailProvider } from './contexts/MailContext';
import Sidebar from './components/Layout/Sidebar';
import MailList from './components/Mail/MailList';
import MailView from './components/Mail/MailView';
import ComposeModal from './components/Compose/ComposeModal';
import { Search, Bell, Settings } from 'lucide-react';
import './styles/App.css';

function App() {
    return (
        <MailProvider>
            <div className="app">
                <header className="app-header">
                    <h1>📧 Почта</h1>
                    <div className="search-bar">
                        <Search size={20} className="search-icon" />
                        <input type="text" placeholder="Поиск писем..." />
                    </div>
                    <div className="user-info">
                        <button className="icon-btn" aria-label="Уведомления">
                            <Bell size={20} />
                        </button>
                        <button className="icon-btn" aria-label="Настройки">
                            <Settings size={20} />
                        </button>
                        <div className="user-avatar">U</div>
                    </div>
                </header>

                <div className="app-body">
                    <Sidebar />
                    <main className="main-content">
                        <MailList />
                        <MailView />
                    </main>
                </div>

                <ComposeModal />
            </div>
        </MailProvider>
    );
}

export default App;