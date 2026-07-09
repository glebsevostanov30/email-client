import React from 'react';
import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Link,
    Hr,
    Preview,
} from '@react-email/components';
import { emailStyles } from './EmailStyles';

export const NotificationEmail = ({
                                      username = 'Пользователь',
                                      notificationTitle = 'Новое уведомление',
                                      notificationMessage = 'У вас есть новое уведомление',
                                      actionLink = '#',
                                      actionText = 'Посмотреть',
                                      year = new Date().getFullYear(),
                                  }) => {
    const previewText = `🔔 ${notificationTitle}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ backgroundColor: '#f6f9fc', padding: '20px' }}>
                <Container style={emailStyles.container}>
                    <Section style={emailStyles.card}>
                        <Text style={emailStyles.heading}>
                            🔔 {notificationTitle}
                        </Text>

                        <Text style={emailStyles.text}>
                            Здравствуйте, {username}!
                        </Text>

                        <Section style={{
                            backgroundColor: '#f1f3f4',
                            padding: '20px',
                            borderRadius: '8px',
                            margin: '20px 0',
                        }}>
                            <Text style={{ ...emailStyles.text, margin: 0 }}>
                                {notificationMessage}
                            </Text>
                        </Section>

                        {actionLink && actionText && (
                            <Section style={{ textAlign: 'center', margin: '30px 0' }}>
                                <Link href={actionLink} style={emailStyles.button}>
                                    {actionText}
                                </Link>
                            </Section>
                        )}

                        <Hr style={{ borderColor: '#e8eaed', margin: '30px 0' }} />

                        <Section style={emailStyles.footer}>
                            <Text style={{ fontSize: '12px', color: '#5f6368' }}>
                                © {year} YourApp. Все права защищены.
                                <br />
                                Вы получили это письмо, потому что подписаны на уведомления.
                            </Text>
                        </Section>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default NotificationEmail;