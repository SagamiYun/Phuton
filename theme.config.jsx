import { useRouter } from 'next/router'

const TITLE = {
    zh: '🌱 Phuton',
    en: '🌱 Phuton'
}

const FOOTER = {
    zh: `Phuton © ${new Date().getFullYear()}`,
    en: `Phuton © ${new Date().getFullYear()}`
}

export default {
    logo: function Logo() {
        const { locale } = useRouter()
        return <span>{TITLE[locale] || TITLE.zh}</span>
    },
    project: {
        link: 'https://github.com/shuding/nextra'
    },
    docsRepositoryBase: 'https://github.com/shuding/nextra/blob/master',
    footer: {
        text: function Footer() {
            const { locale } = useRouter()
            return <span>{FOOTER[locale] || FOOTER.zh}</span>
        }
    },
    useNextSeoProps() {
        const { locale } = useRouter()
        return {
            titleTemplate: locale === 'en'
                ? '%s – Phuton'
                : '%s – Phuton'
        }
    },
    i18n: [
        { locale: 'zh', text: '中文' },
        { locale: 'en', text: 'English' }
    ]
}
