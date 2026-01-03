import '../styles/globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
    const router = useRouter()
    const locale = router.locale || 'zh'
    const messages = require(`../messages/${locale}.json`)

    return (
        <NextIntlClientProvider locale={locale} messages={messages}>
            <Component {...pageProps} />
        </NextIntlClientProvider>
    )
}
