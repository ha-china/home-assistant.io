---
title: "社区亮点：第三期"
description: "VS Code 附加组件、beta、流量指示器"
date: 2020-02-19 00:00:00
date_formatted: "February 19, 2020"
author: Paulus Schoutsen
author_twitter: balloob
categories: Community
og_image: /images/blog/2020-02-19-community-highlights/social.png
---
是我们改版后的社区亮点第三期的时间了。这次又有很多非常棒的内容。

这次由我（Paulus）负责撰写社区亮点。原因是本期的主要内容涉及 Frenck 自己的作品，让他来宣传自己在改版 Visual Studio Code 附加组件上那出色、精彩、美妙、启发性十足的工作，他觉得很别扭。

## Visual Studio Code 附加组件更新

Visual Studio Code 是 Microsoft 推出的一款免费文本编辑器，可以在浏览器中运行。它让管理你的配置变得非常容易。

该附加组件以前仅适用于 Intel NUC 等 x64 设备。通过这次更新，它现在也可用于 ARM64 设备，包括 Raspberry Pi 3 和 4（64 位版本）。

它预装了编辑 Home Assistant 相关文件所需的所有扩展：

- [Home Assistant Config Helper](https://marketplace.visualstudio.com/items?itemName=keesschollaart.vscode-home-assistant)
- [ESPHome VSCode](https://marketplace.visualstudio.com/items?itemName=ESPHome.esphome-vscode)
- YAML 检查器
- Material Design Icons 支持

如果这是你第一次听说 Home Assistant Config Helper，它简直是天才之作。它会在 VS Code 与你的 Home Assistant 实例之间建立实时连接，从而在编辑配置时提供自动补全建议。这一切都已预先配置好，在 VS Code 附加组件中开箱即用。

要安装该附加组件，请在附加组件商店中搜索 Visual Studio Code。

<img src='/home-assistant/images/blog/2020-02-19-community-highlights/vscode.png' alt='Screenshot of Visual Studio Code.' style='border: 0;box-shadow: none;'>

## VS Code 附加组件第二部分

但这个附加组件里还有更多内容！Home Assistant 包含一个附加组件服务注册表，附加组件可以通过它将自己的服务提供给其他附加组件使用，而无需任何配置。VS Code 附加组件利用这一功能提供了内置终端，其中预配置了连接 MariaDB 附加组件和 MQTT 附加组件的工具。

要试用它，请打开 VS Code，点击左上角的菜单按钮 -> 视图 -> 终端。

### MQTT 命令行

_这需要安装 Mosquitto 附加组件以及一个 MQTT 传感器（[说明](https://www.home-assistant.io/integrations/sensor.mqtt)）。_

向 MQTT 主题发布消息：

```bash
mosquitto_pub -t home/bedroom/temperature -m 23
```

或者监视所有经过你的 MQTT 代理的消息：

```bash
mosquitto_sub -t \#
```

### SQL 命令行

_这需要安装 MariaDB 附加组件，并将 recorder 配置为使用它（[说明](https://github.com/home-assistant/hassio-addons/tree/master/mariadb)）。_

查询可用的表：

```bash
mysql -D homeassistant -e "SELECT entity_id, state, last_updated FROM states LIMIT 0, 10"
```

## 测试版时间！

今天我们发布了 Home Assistant Core 0.106 的第一个测试版。它包含了许多出色的功能。想先睹为快即将推出的内容，请查看[测试版发布说明](/home-assistant/blog/2020/02/26/release-106/)。

我个人最兴奋的是扩展后的安全模式。它将保证前端始终能够加载，无论你的配置损坏到什么程度。

## 导航箭头

在 Reddit 上，用户 /u/Jenova70 展示了一个超级炫酷的导航箭头，用于显示他每天通勤路上的交通状况。非常炫酷！说明可以在评论中找到。

<blockquote class="reddit-card" data-card-created="1582092743"><a href="https://www.reddit.com/r/homeassistant/comments/f27dtk/i_built_a_physical_navigation_arrow_that_is/">I built a physical "navigation arrow" that is changing color based on the estimated time of arrival at work (Waze commute data :) )</a> from <a href="http://www.reddit.com/r/homeassistant">r/homeassistant</a></blockquote>

<script async src="/home-assistant//embed.redditmedia.com/widgets/platform.js" charset="UTF-8"></script>

_感谢 Jean-Loïc Pouffier 和 cogneato 提供本条内容！👍_

## 有下一期的建议吗？

你是否见过（或制作过）使用 Home Assistant 实现的精彩、有趣、独特、惊艳、鼓舞人心、不寻常或搞笑的作品？

[点击这里向我们发送你的社区亮点建议](/home-assistant/suggest-community-highlight)。

另外，别忘了通过社交媒体与我们分享你的作品：

- 在 Twitter 上分享！记得提及 [@home_assistant][twitter]
- 在我们的 [Facebook 群组][facebook-group]上分享
- 发布到我们的 [subreddit][reddit]
- 在 Instagram 上标记 [@homeassistant][instagram]
- 或者通过聊天，在 Discord 的 [#lounge][chat] 给我们留言

下期再见！

[chat]: https://www.home-assistant.io/join-chat
[facebook-group]: https://www.facebook.com/groups/HomeAssistant/
[instagram]: https://www.instagram.com/homeassistant/
[reddit]: https://www.reddit.com/r/homeassistant
[twitter]: https://www.twitter.com/home_assistant
