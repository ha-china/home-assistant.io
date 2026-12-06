---
title: "Introducing Hass.io Ingress"
description: "Ingress allows Hass.io add-ons to seamlessly integrate their user interface with Home Assistant"
date: 2019-04-15 00:00:00
date_formatted: "April 15, 2019"
author: Pascal Vizeli
author_twitter: pvizeli
categories: Announcements
og_image: /images/blog/2019-04-hassio-ingress/blogpost.png
---
今天，我们非常自豪地推出 Hass.io 的一项新功能：Ingress。Ingress 允许 Hass.io 附加组件将其用户界面与 Home Assistant 无缝集成。Home Assistant 将负责身份验证和安全连接，因此用户可以直接开始使用附加组件，无需进行任何配置。它开箱即用。即使使用 Nabu Casa 的 Home Assistant Link（前身为 Home Assistant Cloud）远程 UI 也是如此！

<p class='img'>
<img src='/images/blog/2019-04-hassio-ingress/ingress-demo.gif' alt='Ingress demo on Hass.io'>
在 Ingress 上使用附加组件的演示。
</p>

## 已支持 Ingress 的附加组件

一些附加组件已经升级以支持新的 Ingress 功能。以下是一些支持 Ingress 并且现在就可以在附加组件商店中获取的附加组件：

核心附加组件：
- [Configurator](/addons/configurator/)
- [deCONZ](https://github.com/home-assistant/hassio-addons/tree/master/deconz#readme)

社区附加组件：
- [Node-RED](https://github.com/hassio-addons/addon-node-red#readme)
- [Visual Studio Code](https://github.com/hassio-addons/addon-vscode#readme)
- [InfluxDB](https://github.com/hassio-addons/addon-influxdb#readme)
- [SSH & Web Terminal](https://github.com/hassio-addons/addon-ssh#readme)
- [AdGuard Home](https://github.com/hassio-addons/addon-adguard-home#readme)

您可以通过附加组件信息选项卡上的 Ingress 图标来识别支持 Ingress 功能的附加组件：

<p class='img'>
<img src='/images/blog/2019-04-hassio-ingress/ingress_sign.png' alt='Add-on view with Ingress support'>
支持 Ingress 的附加组件视图截图。
</p>

请注意，要升级或安装这些启用了 Ingress 的附加组件，您需要运行 Home Assistant 0.91.3。

## 接下来

发布 Ingress 功能只是一个开始。它让我们能够在未来实现更好的集成。在即将发布的 Home Assistant 0.92 中，我们将添加一项支持：通过附加组件详情页面上的开关，将指向您附加组件的链接添加到 Home Assistant 侧边栏。该链接将打开附加组件的 Ingress 界面，将附加组件嵌入 Home Assistant UI 中。这将使其在外观和体验上都像一个单一的系统。

## 其他新变化

在添加 Ingress 支持的过程中，我们还对 Hass.io 用户界面中的其他一些内容进行了调整和打磨：

- 附加组件视图中的网络端口现在带有描述，让您了解它们的用途。
- 重新加载附加组件商店时，现在会显示加载动画，以指示正在重新加载。

## 面向附加组件开发者

从今天起，Ingress 作为一项附加功能加入，附加组件作者可以选择支持它，前提是附加组件中的应用程序支持该功能。在不同端口上暴露附加组件的旧方式仍将可用。支持哪种方式由附加组件作者自行决定，也可以选择同时支持两者。

如果附加组件要同时支持两者，则不应默认启用通过端口暴露附加组件。相反，应允许用户通过在附加组件配置面板的"网络"部分中指定端口号来启用端口访问。

您是想要在附加组件中支持 Ingress 的附加组件开发者吗？[请查阅开发者文档][dev-docs]。

## 常见问题与已知问题

Hass.io Ingress 是一项全新且复杂的技术。毫无疑问，随着大家开始使用它，我们会发现新的问题。以下是一些常见问题，以及 Ingress 功能目前的一些已知问题。

- **升级附加组件后，我无法直接访问它。**<br>
对附加组件的直接访问现在可能已被附加组件开发者默认禁用。如果附加组件支持同时运行 Ingress 和直接访问，您可以通过在附加组件配置的"网络"部分中设置端口号来重新启用直接访问。

- **升级附加组件后，我的 `panel_iframe` 无法正常工作了。**<br>
这与上面的问题有关。一旦您重新启用直接访问，您的 iFrame 面板就会恢复正常。在 0.92 中自动面板集成落地之前，您也可以手动添加一个指向 Ingress 的面板。

- **我无法升级我的附加组件："此更新与您的系统不再兼容。"**<br>
请将您的 Home Assistant 安装更新到 0.91.3 或更高版本。

- **我无法使用 Tor Browser 或 Firefox 通过 Ingress 访问附加组件。**<br>
我们在最后一刻发现了一个影响基于 Firefox 的浏览器（包括 Tor Browser）的问题。访问使用 WebSockets 的附加组件时存在一些问题。我们已经确定了该问题，预计它将随 Home Assistant 0.91.4 的发布得到解决。


[Configurator]: /addons/configurator/
[deCONZ]: https://github.com/home-assistant/hassio-addons/tree/master/deconz#readme
[Node-RED]: https://github.com/hassio-addons/addon-node-red#readme
[Visual Studio Code]: https://github.com/hassio-addons/addon-vscode#readme
[InfluxDB]: https://github.com/hassio-addons/addon-influxdb#readme
[SSH & Web Terminal]: https://github.com/hassio-addons/addon-ssh#readme
[AdGuard Home]: https://github.com/hassio-addons/addon-adguard-home#readme
[dev-docs]: https://developers.home-assistant.io/docs/apps/presentation/#ingress
