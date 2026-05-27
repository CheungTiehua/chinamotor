# 09｜部署排查清单（内部中文脚手架）

背景：手机无痕模式打开带版本参数的首页，仍然显示旧 Hero 文案。仓库 master 中 Hero 已改为新版文案，因此更像是 Cloudflare 部署、域名绑定或缓存问题。

## 当前判断

代码侧已更新，线上仍旧。

优先检查：

1. 最新 Production 部署是否成功。
2. Cloudflare Pages 项目是否连接当前 GitHub 仓库。
3. Production branch 是否为 master。
4. 自定义域是否绑定到了当前项目，而不是旧项目。
5. Pages 自动域名是否显示新版。
6. 缓存是否仍在服务旧构建。

## 回电脑后的检查顺序

### 1. 检查项目来源

Cloudflare 的 Workers & Pages 中进入 chinamotor 项目，确认 Source 是 GitHub，仓库是 CheungTiehua/chinamotor，生产分支是 master。

### 2. 检查最新部署

进入部署列表，看最新 Production 是否成功。

如果失败，打开日志，重点看 build-kb、next build、opennextjs-cloudflare、TypeScript 或 module not found 错误。

### 3. 检查自定义域

进入自定义域，确认 chinamotor.org 和 www.chinamotor.org 都绑定在当前项目。

如果域名绑定到旧项目，线上会继续显示旧站。

### 4. 对比 Pages 自动域名

打开当前项目的 pages.dev 自动域名。

如果 pages.dev 是新版而正式域名是旧版，优先查自定义域和缓存。

如果 pages.dev 也是旧版，优先查部署是否成功、GitHub 是否连接正确。

### 5. 清缓存

若部署成功且域名绑定正确，执行 Cloudflare 缓存清理，然后用新的版本参数重新打开首页。

## 新版应显示的 Hero

新版首页标题应为：

Motor sourcing from China, reviewed before purchase.

如果仍显示旧的 buyer-side control 句子，说明线上还不是最新构建。

## 处理原则

如果仓库代码已经是新版，线上仍旧，不继续靠改文案解决。先查部署链路。