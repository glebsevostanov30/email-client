import React from 'react';
import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Column,
    Row,
    Text,
    Link,
    Img,
    Hr,
    Preview,
} from '@react-email/components';
import { emailStyles } from './EmailStyles';

export const WelcomeEmail = ({
                                 username = 'Пользователь',
                                 loginLink = 'https://yourapp.com/login',
                                 year = new Date().getFullYear(),
                             }) => {
    const previewText = `Добро пожаловать в наш сервис, ${username}!`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ backgroundColor: '#f6f9fc', padding: '20px' }}>
                <Container style={emailStyles.container}>
                    <Section style={emailStyles.card}>
                        <Section style={{ textAlign: 'center', marginBottom: '30px' }}>
                            <Img
                                src="https://via.placeholder.com/150x50/1a73e8/ffffff?text=Your+Logo"
                                alt="Logo"
                                style={{ margin: '0 auto' }}
                            />
                        </Section>

                        <Text style={emailStyles.heading}>
                            Добро пожаловать, {username}! 🎉
                        </Text>

                        <Text style={emailStyles.text}>
                            Мы рады приветствовать вас в нашем сервисе. Ваш аккаунт был успешно создан.
                        </Text>

                        <Text style={emailStyles.text}>
                            Чтобы начать пользоваться всеми возможностями, пожалуйста, подтвердите ваш email адрес.
                        </Text>

                        <Section style={{ textAlign: 'center', margin: '30px 0' }}>
                            <Link href={loginLink} style={emailStyles.button}>
                                Подтвердить Email
                            </Link>
                        </Section>

                        <Text style={emailStyles.text}>
                            Если кнопка не работает, скопируйте ссылку в браузер:
                            <br />
                            <Link href={loginLink} style={{ color: '#1a73e8' }}>
                                {loginLink}
                            </Link>
                        </Text>

                        <Hr style={{ borderColor: '#e8eaed', margin: '30px 0' }} />

                        <Text style={emailStyles.text}>
                            <strong>Что дальше?</strong>
                            <br />
                            • Настройте ваш профиль
                            <br />
                            • Изучите документацию
                            <br />
                            • Начните работу с проектами
                        </Text>

                        <Section style={emailStyles.footer}>
                            <Text>
                                С уважением, команда YourApp
                                <br />
                                <span style={{ color: '#5f6368', fontSize: '12px' }}>
                  © {year} YourApp. Все права защищены.
                </span>
                            </Text>
                            <Text style={{ fontSize: '12px', color: '#5f6368' }}>
                                Это автоматическое сообщение, пожалуйста, не отвечайте на него.
                                <br />
                                Если у вас есть вопросы, свяжитесь с нами по адресу{' '}
                                <Link href="mailto:support@yourapp.com" style={{ color: '#1a73e8' }}>
                                    support@yourapp.com
                                </Link>
                            </Text>
                        </Section>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default WelcomeEmail;