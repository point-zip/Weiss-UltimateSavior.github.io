import { defineConfig } from 'vitepress'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER
const isUserOrOrgPage =
  Boolean(repositoryName && repositoryOwner) &&
  repositoryName === `${repositoryOwner}.github.io`

const inferredBase =
  process.env.GITHUB_ACTIONS && repositoryName && !isUserOrOrgPage
    ? `/${repositoryName}/`
    : '/'

const base = process.env.VITEPRESS_BASE ?? inferredBase

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: 'docs',
  title: 'Tyranor Next',
  description: 'Android 多引擎视觉小说聚合启动器文档',
  lang: 'zh-CN',
  base,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#5c73e7' }],
    ['link', { rel: 'icon', href: `${base}icon/tyranor-next.png` }]
  ],

  themeConfig: {
    logo: '/icon/tyranor-next.png',
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/introduction' },
      { text: '功能特性', link: '/features/' },
      { text: '引擎支持', link: '/engines/' },
      { text: '开发文档', link: '/development/' }
    ],
    sidebar: [
      {
        text: '快速开始',
        items: [
          { text: '项目简介', link: '/guide/introduction' },
          { text: '安装要求', link: '/guide/installation' },
          { text: '开始使用', link: '/guide/quick-start' }
        ]
      },
      {
        text: '功能特性',
        items: [
          { text: '功能概览', link: '/features/' },
          { text: '游戏库管理', link: '/features/library-management' },
          { text: '存档与补丁', link: '/features/saves-and-patches' }
        ]
      },
      {
        text: '引擎支持',
        items: [
          { text: '引擎总览', link: '/engines/' },
          {
            text: '内置原生运行时',
            items: [
              { text: 'Kirikiri', link: '/engines/kirikiri' },
              { text: 'ONScripter', link: '/engines/onscripter' },
              { text: 'Artemis', link: '/engines/artemis' },
              { text: 'Siglus', link: '/engines/siglus' },
              { text: 'RealLive / AVG32 / UK2', link: '/engines/framebuffer' },
              { text: 'FVP', link: '/engines/fvp' },
              { text: 'Ethornell / BGI', link: '/engines/ethornell' },
              { text: 'CMVS', link: '/engines/cmvs' },
              { text: 'System35', link: '/engines/system35' },
              { text: 'System4', link: '/engines/system4' },
              { text: 'SystemNNN', link: '/engines/systemnnn' },
              { text: 'SoftPAL', link: '/engines/softpal' }
            ]
          },
          {
            text: '内置网页壳',
            items: [
              { text: 'RPG Maker MV / MZ', link: '/engines/rpg-maker-mv-mz' },
              { text: 'TyranoBuilder / VN / WebOther', link: '/engines/tyrano-vn-webother' }
            ]
          },
          {
            text: '外置 APK 引擎模块',
            items: [
              { text: 'RPG Maker RGSS', link: '/engines/rpg-maker-rgss' },
              { text: 'EasyRPG', link: '/engines/easyrpg' },
              { text: "Ren'Py", link: '/engines/renpy' },
              { text: 'Ruffle', link: '/engines/ruffle' },
              { text: 'YU-RIS', link: '/engines/yuris' },
              { text: 'MAGES.', link: '/engines/impacto' },
              { text: 'ShiinaRio', link: '/engines/shiinai-rio' },
              { text: 'AGE', link: '/engines/age' },
              { text: 'Godot 3 / 4', link: '/engines/godot' }
            ]
          },
          {
            text: '模拟器与手动添加',
            items: [
              { text: 'Winlator', link: '/engines/winlator' },
              { text: 'PSP', link: '/engines/psp' },
              { text: 'Nintendo Switch', link: '/engines/switch' },
              { text: 'Android（手动添加）', link: '/engines/android' }
            ]
          }
        ]
      },
      {
        text: '开发文档',
        items: [
          { text: '开发概览', link: '/development/' },
          { text: '架构说明', link: '/development/architecture' },
          { text: '参与贡献', link: '/development/contribution' }
        ]
      }
    ],
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/Weiss-UltimateSavior/Tyranor-Next'
      }
    ],
    footer: {
      message: 'Released under the GPL-2.0 License.',
      copyright: 'Copyright © Weiss-UltimateSavior'
    },
    search: {
      provider: 'local'
    },
    editLink: {
      pattern:
        'https://github.com/Weiss-UltimateSavior/Weiss-UltimateSavior.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    lastUpdated: {
      text: '最后更新'
    }
  }
})
