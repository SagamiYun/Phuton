export default {
    logo: <span>🌱 Plant Knowledge Base</span>,
    project: {
        link: 'https://github.com/shuding/nextra'
    },
    docsRepositoryBase: 'https://github.com/shuding/nextra/blob/master',
    footer: {
        text: 'Plant Knowledge Base © 2024'
    },
    useNextSeoProps() {
        return {
            titleTemplate: '%s – Plant Knowledge Base'
        }
    }
}
