---
title: "静态网站"
description: "使用 Home Assistant 提供静态网站。"
date: 2016-04-07 06:28:00
date_formatted: "April 7, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2016-04-display/ha-display.png
---

Home Assistant 的前端由一个本地 Web 服务器提供。如果你已经[自定义](/home-assistant/getting-started/devices/#customizing-devices-and-services)了你的安装，那么你已经在使用此功能。Home Assistant 配置目录（`.homeassistant`）中 `www` 文件夹的内容可通过 `/local` 访问（例如，对于 `index.html` 文件，可通过 `https://localhost:8123/local/index.html` 访问）。

不过，你还能做更多事情！你不仅可以在那里托管用于自定义的图片，还可以托管 HTML 文件，甚至包括 CSS 和 Javascript 的 Web 应用。

<p class='img'>
<img src='/home-assistant/images/blog/2016-04-display/ha-display.png' />
</p>

<!--more-->

过去，"智能镜子（Smart mirror）"这个流行词在我们的[聊天室](https://discord.gg/home-assistant)中出现过几次，甚至还进入了[问题跟踪器](https://github.com/home-assistant/home-assistant/issues/1392)。如果你家中或公寓里某处已经运行着 Home Assistant，现有解决方案（[Smart mirror](https://docs.smart-mirror.io/)、[MagicMirror](https://michaelteeuw.nl/tagged/magicmirror) 和 [HomeMirror](https://github.com/HannahMitt/HomeMirror)）似乎有些大材小用。为什么不直接在平板上显示由 Home Assistant 提供的网页呢？无需应用，也无需在后台运行 Raspberry Pi。

有很多方法可以实现这一点……[RESTful API](/home-assistant/developers/rest_api/)、~~Python API~~，或某个[历史记录组件](/home-assistant/integrations/#history)。如果要做一个网页，我会使用 [MQTT Eventstream 组件](/home-assistant/integrations/mqtt_eventstream/)和 [Eclipse Paho JavaScript Client](https://www.eclipse.org/paho/clients/js/)。

[HBMQTT](https://pypi.org/pypi/hbmqtt) broker 为 MQTT 提供 websockets 支持，而网页中包含的 mqttws31.js 让你可以访问 MQTT 消息。这只需几分钟。好吧，实际花的时间稍长一些，因为我不是 JavaScript 开发者，要创建用于显示环境详细信息的软件部分。源代码位于 [https://github.com/fabaff/home-assistant-display](https://github.com/fabaff/home-assistant-display)，上面的截图展示了结果。我想，任何熟悉 JavaScript 的人都能够减少代码量并使其更加灵活。好吧，这只是一个原型和展示，用来在这篇博客文章中包含一张图片。

我希望这篇小文章能给你一些启发，以非常规方式扩展 Home Assistant。
