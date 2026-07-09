import React from 'react';
import { useMail } from '../../contexts/MailContext';
import EmailTemplateEditor from './EmailTemplateEditor';

const ComposeModal = () => {
    const { isComposeOpen, setIsComposeOpen } = useMail();

    if (!isComposeOpen) return null;

    return <EmailTemplateEditor onClose={() => setIsComposeOpen(false)} />;
};

export default ComposeModal;