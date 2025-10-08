export default defineAppConfig({
  ui: {
    colors: {
      primary: 'violet',
      neutral: 'slate'
    },
    footer: {
      slots: {
        root: 'border-t border-default',
        left: 'text-sm text-muted'
      }
    }
  },
  seo: {
    siteName: 'Education Day Storyblok'
  },
  header: {
    title: 'Education Day Storyblok',
    to: '/',
    search: true,
    colorMode: true,
    links: []
  },
  footer: {
    credits: `Built with Nuxt UI • © ${new Date().getFullYear()}`,
    colorMode: false,
    links: []
  },
  toc: {
    title: 'Table of Contents',
    bottom: {
      title: 'Community',
      edit: 'https://github.com/nuxt-ui-templates/docs/edit/main/content',
      links: [
        {
          label: 'Next.js Documentation',
          icon: 'i-simple-icons-nextdotjs',
          to: 'https://nextjs.org/docs',
          target: '_blank'
        },
        {
          label: 'Nuxt Documentation',
          icon: 'i-simple-icons-nuxtdotjs',
          to: 'https://nuxt.com/docs',
          target: '_blank'
        },
        {
          label: 'Storyblok Documentation',
          icon: 'i-simple-icons-storyblok',
          to: 'https://www.storyblok.com/docs',
          target: '_blank'
        }
      ]
    }
  }
})
