import React from 'react';
import {
    Html,
    Head,
    Body,
    Container,
    Section,
    Text,
    Link,
    Img,
    Hr,
    Preview,
    Column,
    Row,
} from '@react-email/components';
import { emailStyles } from './EmailStyles';

export const NewsletterEmail = ({
                                    username = 'Читатель',
                                    title = 'Новости месяца',
                                    articles = [
                                        {
                                            title: 'Новая функция: Умные уведомления',
                                            description: 'Мы добавили AI-помощника для управления уведомлениями',
                                            link: '#',
                                        },
                                        {
                                            title: 'Обновление дизайна',
                                            description: 'Посмотрите, как изменился интерфейс вашего приложения',
                                            link: '#',
                                        },
                                        {
                                            title: 'Скоро: Мобильное приложение',
                                            description: 'Мы готовимся к запуску мобильной версии',
                                            link: '#',
                                        },
                                    ],
                                    year = new Date().getFullYear(),
                                }) => {
    const previewText = `📰 ${title} для ${username}`;

    return (
        <Html>
            <Head />
            <Preview>{previewText}</Preview>
            <Body style={{ backgroundColor: '#f6f9fc', padding: '20px' }}>
                <Container style={emailStyles.container}>
                    <Section style={emailStyles.card}>
                        <Section style={{ textAlign: 'center', marginBottom: '30px' }}>
                            <Img
                                src="https://via.placeholder.com/150x50/1a73e8/ffffff?text=Newsletter"
                                alt="Newsletter"
                                style={{ margin: '0 auto' }}
                            />
                        </Section>

                        <Text style={emailStyles.heading}>
                            📰 {title}
                        </Text>

                        <Text style={emailStyles.text}>
                            Привет, {username}! Вот что нового в нашем сервисе за этот месяц.
                        </Text>

                        {articles.map((article, index) => (
                            <Section key={index} style={{
                                backgroundColor: '#f8f9fa',
                                padding: '16px',
                                borderRadius: '8px',
                                marginBottom: '16px',
                            }}>
                                <Text style={{ ...emailStyles.text, fontWeight: 'bold', marginBottom: '8px' }}>
                                    {article.title}
                                </Text>
                                <Text style={{ ...emailStyles.text, marginBottom: '8px' }}>
                                    {article.description}
                                </Text>
                                <Link href={article.link} style={{ color: '#1a73e8' }}>
                                    Читать подробнее →
                                </Link>
                            </Section>
                        ))}

                        <Section style={{ textAlign: 'center', margin: '30px 0' }}>
                            <Link href="#" style={emailStyles.button}>
                                Посмотреть все новости
                            </Link>
                        </Section>

                        <Hr style={{ borderColor: '#e8eaed', margin: '30px 0' }} />

                        <Section style={emailStyles.footer}>
                            <Text style={{ fontSize: '12px', color: '#5f6368' }}>
                                © {year} YourApp. Все права защищены.
                                <br />
                                Вы получили это письмо, потому что подписаны на нашу рассылку.
                                <br />
                                <Link href="#" style={{ color: '#1a73e8' }}>
                                    Отписаться от рассылки
                                </Link>
                            </Text>
                        </Section>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};

export default NewsletterEmail;