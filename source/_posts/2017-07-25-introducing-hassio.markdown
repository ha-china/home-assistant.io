---
title: "Hass.io 正式发布"
description: "终极家庭自动化中枢来了。"
date: 2017-07-25 00:02:05 +0000
date_formatted: "July 25, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/default-social.png
---

**TL;DR：** 今天我们正式推出 [Hass.io]。Hass.io 是一个操作系统，它会负责安装和更新 Home Assistant，可以从 Home Assistant 的用户界面进行管理，支持创建/恢复配置快照，并且可以通过 [Hass.io 附加组件（add-on）][addons]（包括 [Google Assistant] 和 [Let's Encrypt]）轻松扩展。

----

Home Assistant 距离诞生四周年还有两个月。在这段时间里，物联网（Internet of Things）真正腾飞了，我们见证了许多新设备和新服务的出现，比如 Google Home 等语音助手的问世，以及 Apple HomeKit 等新标准的推出。

其中一些功能 Home Assistant 已经原生支持，另一些则通过第三方应用集成到 Home Assistant 中。这些繁杂的组件让用户不得不花费大量时间维护系统和应用，而不是专注于家庭自动化。

于是我们决定暂时放下 Home Assistant 的日常开发，看看能否提供一个让用户轻松完成更新的解决方案。一个可以刷写到你的 Raspberry Pi 上、之后无需再操心的解决方案。一个依然以本地优先并尊重用户隐私的解决方案。

这就是 [Pascal Vizeli] 提出 Hass.io 的缘由——一个基于 [ResinOS] 和 [Docker] 的操作系统。Hass.io 会负责安装和更新 Home Assistant，可以从 Home Assistant 的用户界面进行管理，支持创建/恢复配置快照，并且可以通过 [Hass.io 附加组件][addons]轻松扩展。

要安装附加组件，用户可以浏览内置的附加组件商店，安装、配置和更新任何可用的应用。想把你的设备变成 Google Assistant，或者想通过 Samba/Windows 网络共享访问你的配置？两者都只需几次点击！([视频演示 - 38 秒，无声音][install-demo])

发布时我们已内置了几个[附加组件][addons]，如 [Google Assistant]、[Let's Encrypt] 和 [Duck DNS]。除了我们的内部附加组件之外，你还可以创建并分享自己的附加组件仓库。在测试期间，我们已经看到一些很棒的附加组件被分享出来：[Homebridge][olivierg]、[InfluxDB][bestlibre]、[HASS Configurator][danielperna] 和 [AppDaemon][vkorn]。

由于我们坚信技术的开放性，我们以 Apache 2.0 许可证将 Hass.io 作为[开源项目]发布。这样，任何用户都可以确保在自己家中运行的代码是安全可靠的。

- [了解更多关于 Hass.io 的信息][Hass.io]
- [安装 Hass.io][install]
- [可用的附加组件][addons]

_一些常见问题在下方"阅读更多"部分解答。_

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/XWPluWcYRMI" frameborder="0" allowfullscreen></iframe>
</div>

Hass.io 由 [Pascal Vizeli] 构建，用户界面由 [Paulus Schoutsen] 制作，介绍视频由 [BRUHAutomation] 制作。特别感谢 [Resin.io] 构建 ResinOS 并帮助我们入门。也衷心感谢社区提供的早期反馈、文档协助以及附加组件开发 ❤️

<!--more-->

#### Hass.io 会成为运行 Home Assistant 的唯一方式吗？

Hass.io 是可选的，并且永远都是可选的。你仍然可以在任何能运行 Python 的地方运行 Home Assistant。

#### 发布时支持哪些设备？

最初我们支持 Raspberry Pi 1、2、3 和 Intel NUC。高级用户还可以[在 Linux 服务器上安装 Hass.io][advanced-install]。

#### 我可以在机器上安装软件包或脚本吗？

不可以，因为我们使用的是无状态的 Docker 容器。要安装软件包，你需要编写一个与 Home Assistant 交互的本地附加组件。参见[我们的教程][run-local]。

#### 我可以在另一台设备上恢复快照吗？

可以，任何 Hass.io 快照都可以在任何设备上恢复。

#### Hass.io 配置面板包含强大的工具。为什么除了 Home Assistant 登录之外没有额外的安全保护？

这项功能正在开发中。我们已经实现了[后端](https://github.com/home-assistant/hassio/pull/41)，并计划很快发布相应的用户界面。

#### 有路线图吗？

我们使用 [Pivotal Tracker] 来跟踪正在进行的工作以及我们可能着手的事项。

[Hass.io]: /hassio
[install]: /hassio/installation
[Homebridge]: https://github.com/nfarina/homebridge
[hb-hass]: https://github.com/home-assistant/homebridge-homeassistant
[Pascal Vizeli]: https://github.com/pvizeli/
[Paulus Schoutsen]: https://github.com/balloob/
[ResinOS]: https://resinos.io/
[Docker]: https://www.docker.com/
[addons]: /apps/
[bestlibre]: https://community.home-assistant.io/t/repository-bestlibre-addons-repository/18037
[danielperna]: https://community.home-assistant.io/t/repository-hass-configurator/17838
[olivierg]: https://community.home-assistant.io/t/repository-homebridge-add-on/18569
[vkorn]: https://community.home-assistant.io/t/repository-few-addons/20659
[install-demo]: https://youtu.be/NfyavpAg4as
[BRUHAutomation]: https://www.youtube.com/channel/UCLecVrux63S6aYiErxdiy4w
[open source]: https://github.com/home-assistant/hassio
[Google Assistant]: /addons/google_assistant/
[Let's Encrypt]: /addons/lets_encrypt/
[Duck DNS]: /addons/duckdns/
[advanced-install]: /hassio/installation/#alternative-install-on-generic-linux-server
[Pivotal Tracker]: https://www.pivotaltracker.com/n/projects/2020851
[Resin.io]: https://resin.io
