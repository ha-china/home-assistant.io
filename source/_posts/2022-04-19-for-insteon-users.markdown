---
layout: post
title: "嘿，Insteon 用户们！"
description: "汇集最新信息，帮助 Insteon 用户迁移到 Home Assistant。"
date: 2022-04-19 00:00:00
date_formatted: "April 19, 2022"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories:
- Announcements
og_image: /images/integrations/insteon/insteon-products.jpg
---
_美国智能家居公司 Insteon 突然停止运营并关闭了其云服务。虽然 Insteon 产品可以在本地通信，但其应用和语音助手集成却不能。没有这些，用户将无法控制和配置他们的集线器，自动化也无法运行。_

如果您是受影响的 Insteon 用户之一，这篇文章就是为您准备的。

好消息是，Home Assistant 可以通过 Insteon 集线器或调制解调器与您的 Insteon 设备通信。您可以像往常一样配对新设备并设置链接。

另一个好消息是，Home Assistant 100% 本地运行。它的任何功能都不需要云服务，也没有人可以远程关闭它。

<p class='img'>
<img src='/home-assistant/images/integrations/insteon/insteon-products.jpg' alt='Overview of supported Insteon modems & hubs'>
支持的 Insteon 调制解调器和集线器概览
</p>

运行 Home Assistant 有很多不同的方式。最简单且最佳的方式是[购买一台专用设备来运行 Home Assistant](/home-assistant/blog/2022/04/16/device-to-run-home-assistant/)。或者，如果您家里有服务器并且熟悉相关技术，可以尝试我们的[虚拟机](/home-assistant/installation/alternative#install-home-assistant-operating-system)或 [Docker 容器](/home-assistant/installation/alternative#install-home-assistant-container)安装方式。

当您把 Home Assistant 运行起来之后，请参阅 Insteon 集成的[文档](https://www.home-assistant.io/integrations/insteon/)了解如何进行设置。它支持 [2413U] USB 和 [2412S] RS242 两种型号的 PLM，以及 [2448A7] USB 适配器。它还经过测试，可与 [2242] 和 [2245] 集线器配合使用。

[Tom Harris](https://github.com/teharris1) 负责 Home Assistant 中 Insteon 集成的开发工作，他正在为 Home Assistant 界面的全新 Insteon 页面做最后的完善。这个页面让您可以像通过 Insteon 应用那样，更轻松地管理您的 Insteon 网络。预计将在 1-2 周内可用。

<p class='img'>
<img src='/home-assistant/images/blog/2022-04-for-insteon-users/insteon-panel-1.jpg' alt='Screenshot of the upcoming Insteon page'>
即将推出的 Insteon 页面截图
</p>

Home Assistant 是一个开放而友好的社区，乐于帮助新用户。如果遇到问题，欢迎加入 [Discord 聊天室](/home-assistant/join-chat/)或[我们的论坛](https://www.home-assistant.io/join-chat/)。

如果您想与其他 Insteon 用户交流，我们推荐 [Reddit 上的 /r/Insteon 社区](https://www.reddit.com/r/insteon/)。

要了解 Home Assistant 最新版本的动态，请在 [Twitter](https://twitter.com/home_assistant)、[Facebook](https://www.facebook.com/homeassistantio) 上关注我们，或[订阅我们的新闻通讯](/home-assistant/newsletter/)。

<p class='img'>
<img src='/home-assistant/images/blog/2022-04-for-insteon-users/insteon-panel-2.jpg' alt='Another screenshot of the upcoming Insteon page'>
即将推出的 Insteon 页面的另一张截图
</p>

[2413U]: https://www.insteon.com/powerlinc-modem-usb
[2412S]: https://www.insteon.com/powerlinc-modem-serial
[2448A7]: https://www.smarthome.com/insteon-2448a7-portable-usb-adapter.html
[2245]: https://www.insteon.com/insteon-hub/
[2242]: https://www.insteon.com/support-knowledgebase/2014/9/26/insteon-hub-owners-manual
