import { defineConfig } from 'vitepress'

// VitePress 1.6 会在进入某个分组内的页面时把该分组自动展开，
// 这里去掉该行为：分组保持收起，只有手动点标题才展开
function noAutoExpandSidebarGroup() {
  const TARGET = 'theme-default/composables/sidebar.js'
  const AUTO_EXPAND = '(isActiveLink.value || hasActiveLink.value) && (collapsed.value = false);'
  return {
    name: 'wiki-no-auto-expand-sidebar-group',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!id.includes(TARGET)) return
      if (!code.includes(AUTO_EXPAND)) {
        console.warn('[wiki] 侧边栏自动展开补丁未命中：vitepress 内部实现可能已变，检查该文件里的自动展开语句')
        return
      }
      return code.replace(AUTO_EXPAND, '/* 已移除：不再随当前页面自动展开 */;')
    },
  }
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: '淇淇的wiki - 个人技术与实战知识库',
  description: '淇淇的wiki是一个持续更新的个人知识库，分享 Linux 日常使用、服务器配置部署、建站教程与常见问题排错，记录实用操作笔记与高效解决方案。',
  lang: 'zh-CN',
  appearance: 'dark',

  sitemap: {
    hostname: 'https://wiki.tjq.one',
    transformItems: (items) => items.filter(
      (item) => !/^\/?(?:void(?:\/|\.html|$)|404(?:\.html)?$)/.test(item.url),
    ),
  },

  head: [
    ['link', { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
  ],

  // 让文档里直接写的裸网址（如 https://...）自动变成可点击链接
  markdown: {
    linkify: true,
  },

  vite: {
    plugins: [noAutoExpandSidebarGroup()],
  },

  themeConfig: {
    siteTitle: '淇淇的wiki',
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '我的养鸡场', link: 'https://vps.tjq.one/' },
    ],

    sidebar: [
      {
        text: '安装指南',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/installation/' },
          { text: 'iStoreOS', link: '/installation/istoreos' },
          { text: 'Windows', link: '/installation/windows' },
          { text: 'Ventoy 启动U盘', link: '/installation/ventoy' },
          { text: 'PVE', link: '/installation/pve' },
        ],
      },
      {
        text: 'Linux配置',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/system-config/' },
          { text: '主机名', link: '/system-config/hostname' },
          { text: '软件源', link: '/system-config/repo' },
          { text: '用户和用户组', link: '/system-config/users' },
          { text: 'SSH 配置', link: '/system-config/ssh' },
          { text: 'DNS 配置', link: '/system-config/dns' },
          { text: '禁止 ping', link: '/system-config/ping' },
          { text: 'swap 交换内存', link: '/system-config/swap' },
          { text: 'BBR 拥塞控制', link: '/system-config/bbr' },
          { text: 'NFS 共享', link: '/system-config/nfs' },
          { text: '终端与 Shell', link: '/system-config/terminal' },
        ],
      },
      {
        text: 'Windows配置',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/windows/' },
          { text: '系统优化', link: '/windows/optimize' },
          { text: 'AD 域搭建', link: '/windows/ad-domain' },
        ],
      },
      {
        text: '应用部署',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/deploy/' },
          { text: 'Docker', link: '/deploy/docker' },
          { text: 'Nginx', link: '/deploy/nginx' },
          { text: 'Nginx UI', link: '/deploy/nginx-ui' },
          { text: 'Nginx Proxy Manager', link: '/deploy/nginx-proxy-manager' },
          { text: 'FRP 内网穿透', link: '/deploy/frp' },
          { text: 'Realm 端口转发', link: '/deploy/realm' },
          { text: 'ddns-go 动态域名', link: '/deploy/ddns-go' },
          { text: 'Sub2api', link: '/deploy/sub2api' },
          { text: 'Uptime Kuma', link: '/deploy/uptime-kuma' },
          { text: 'Komari', link: '/deploy/komari' },
          { text: '哪吒监控', link: '/deploy/nezha' },
          { text: 'SmokePing', link: '/deploy/smokeping' },
          { text: 'Fast Note Sync', link: '/deploy/fast-note-sync' },
          { text: 'Memos 碎片笔记', link: '/deploy/memos' },
          { text: 'TeamSpeak', link: '/deploy/teamspeak' },
          { text: 'Navidrome', link: '/deploy/navidrome' },
          { text: 'Calibre-Web', link: '/deploy/calibre-web' },
          { text: 'Rclone', link: '/deploy/rclone' },
          { text: 'FileBrowser Quantum', link: '/deploy/filebrowser' },
          { text: 'OpenList', link: '/deploy/openlist' },
          { text: 'Cloudreve', link: '/deploy/cloudreve' },
          { text: 'ArchiSteamFarm', link: '/deploy/asf' },
          { text: 'Odoo ERP 企业管理', link: '/deploy/odoo' },
          { text: 'Netdata', link: '/deploy/netdata' },
          { text: 'Prometheus + Grafana', link: '/deploy/prometheus-grafana' },
          { text: '夜莺 Nightingale', link: '/deploy/nightingale' },
          { text: 'Sunshine 游戏串流', link: '/deploy/sunshine' },
        ],
      },
      {
        text: '软件安装',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/software/' },
          { text: '浏览器', link: '/software/browser' },
          { text: '文本编辑器', link: '/software/text-editor' },
          { text: '解压软件', link: '/software/archive' },
          { text: '鼠标驱动', link: '/software/mouse-driver' },
          { text: '输入法', link: '/software/ime' },
          { text: '终端软件', link: '/software/terminal' },
          { text: '远程工具', link: '/software/remote' },
          { text: '代理软件', link: '/software/proxy' },
          { text: 'U盘工具', link: '/software/usb-tool' },
          { text: '音频软件', link: '/software/audio' },
          { text: '影音软件', link: '/software/media' },
          { text: '视频编辑工具', link: '/software/video-edit' },
          { text: 'Adobe', link: '/software/adobe' },
          { text: '聊天通讯', link: '/software/chat' },
        ],
      },
      {
        text: 'AI',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/ai/' },
          { text: 'Hermes', link: '/ai/hermes' },
          { text: 'Herdr AI 多终端管理', link: '/ai/herdr' },
          { text: 'OpenCode AI 编程助手', link: '/ai/opencode' },
          { text: 'magpie 模型网关', link: '/ai/magpie' },
          { text: 'DeepSeek Harness', link: '/ai/deepseek-harness' },
          { text: 'Todos Agent 协作工作台', link: '/ai/todos' },
          { text: 'Dify 大模型应用开发平台', link: '/ai/dify' },
          { text: 'Cindy 跨设备 AI Agent', link: '/ai/cindy' },
          { text: 'llama.cpp 本地模型推理', link: '/ai/llama-cpp' },
        ],
      },
      {
        text: '其他',
        collapsed: true,
        items: [
          { text: '章节概览', link: '/other/' },
          { text: '常用脚本', link: '/other/scripts' },
          { text: '终端查询天气预报', link: '/other/weather' },
          { text: '监控测试 IP', link: '/other/monitor-ip' },
          { text: 'Server酱推送', link: '/other/serverchan' },
          { text: 'Firefox 配置', link: '/other/firefox' },
        ],
      },
      {
        text: '神秘空洞',
        collapsed: true,
        items: [
          { text: '神秘目录', link: '/void/' },
        ],
      },
    ],

    outline: { label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdated: { text: '最后更新', formatOptions: { dateStyle: 'short' } },
    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/tarkyn915/Linuxwiki' },
    ],
  },
})
