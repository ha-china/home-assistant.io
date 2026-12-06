---
title: "改进的 Hass.io 构建系统"
description: "我们为 Hass.io 和附加组件引入了全新且改进的 Hass.io 构建系统。"
date: 2017-09-26 04:00:00 +0100
date_formatted: "September 26, 2017"
author: Pascal Vizeli
categories: Technology
---

{% note %}
这将是一篇面向 Hass.io 附加组件开发者以及本地构建附加组件（非默认方式）用户的技术文章。
{% endnote %}

两个月前，我们[发布了 Hass.io][intro]，让用户能够轻松安装、更新和管理他们的 Home Assistant 安装。在这么短的时间内，我们看到了社区的高度认可。目前约有 20% 的用户选择 Hass.io 作为运行 Home Assistant 的方式。我们还看到许多附加组件在[论坛][addon-repos]上发布。目前已有 14 个充满附加组件的仓库在分享！

Hass.io 构建在 Docker（一种容器运行时）之上。Docker 不支持的一件事是动态构建环境。这对 Hass.io 来说很麻烦，因为支持多种 CPU 架构正是我们所需要的！幸运的是，这个功能已在 Docker 17.05 中加入。通过将 Docker 17.05 作为最低支持版本，我们将能够用开箱即用的标准 Dockerfile 替换我们基于模板的 Dockerfile 方案。感谢 [Frenck][frenck] 告知我们这个新的构建功能。

此变更仅影响构建附加组件或使用本地构建附加组件的用户。你可以在附加组件的详情页面查看你的附加组件是否为本地构建。

{% tip %}

如果你是附加组件开发者，请阅读[文档][publishing-addons]了解如何将你的附加组件发布到 Docker Hub。这将大大改善用户体验。

{% endtip %}

### 模板变更

作为附加组件开发者，你只需在模板中修改一行即可使其与新系统兼容。如果愿意，你还可以使用新的 [`build.json`][build-file] 文件更改镜像的默认构建选项。

旧版：

```dockerfile
FROM %%BASE_IMAGE%%
```

新版：

```dockerfile
ARG BUILD_FROM
FROM $BUILD_FROM
```

### 时间安排

新系统将随 Hass.io 0.64 和 Host OS 1.1 一起启用。Host OS 1.1 现已可用。请前往 Hass.io 面板中的高级设置开始 OTA 更新。

我们还更新了构建脚本，并将其替换为 [builder docker 引擎][builder]。这个构建器使部署 Hass.io 组件变得非常简单。所有基础功能均已支持。如果你需要更多功能，请查看[Community Hass.io Add-ons 项目的构建器][community-builder]。

[hassio-hardware-image-release]: https://github.com/home-assistant/hassio-build/releases/tag/1.1
[install]: /hassio/installation/
[builder]: https://github.com/home-assistant/hassio-builder
[frenck]: https://github.com/frenck
[build-file]: /developers/hassio/addon_config/#add-on-extended-build
[addon-repos]: https://community.home-assistant.io/tags/hassio-repository
[community-builder]: https://github.com/hassio-addons/build-env
[intro]: /blog/2017/07/25/introducing-hassio/
[publishing-addons]: /developers/hassio/addon_publishing/#custom-add-ons
