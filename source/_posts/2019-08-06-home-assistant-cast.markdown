---
title: "Home Assistant Cast"
description: "在 Chromecast 或带屏幕的 Google Assistant 设备上显示 Home Assistant。"
date: 2019-08-06 01:11:03
date_formatted: "August 6, 2019"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2019-08-home-assistant-cast/social.png
---
<p class='img'>
<img src='/home-assistant/images/blog/2019-08-home-assistant-cast/hero.png' alt='Picture of a Google Nest Hub with the Home Assistant UI on it.'>
</p>

家庭自动化本身从来都不是 Home Assistant 的目标。相反，它是一个工具，让我们能够借助技术改善自己和身边人的生活。我在 [3 年半前](https://www.home-assistant.io/blog/2016/01/19/perfect-home-automation/)曾写过这方面的文章，而这一直是我们在构建 Home Assistant 过程中的指导原则。

今天，我们推出 Home Assistant Cast 来帮助实现这一目标。借助 Home Assistant Cast，家中的每个人都可以快速查看房屋状态和住户情况，并快速调整最重要的设置。这是通过在你家中已有的 Chromecast 驱动的屏幕上运行来实现的：你的 Google Nest Hub 和电视。

你可以访问 [**Home Assistant Cast 启动器网站**](https://cast.home-assistant.io)来启动 Home Assistant Cast。它适用于过去一年内发布的任何版本的 Home Assistant。Home Assistant Cast 可以显示任何 Lovelace 视图，包括对自定义卡片和主题的支持。没有 Lovelace 配置？别担心，我们会生成一个视图并显示它。

如需演示，也可以查看 [Home Assistant Cast 启动器](https://cast.home-assistant.io)。如果你有任何问题，请务必查看[常见问题解答](https://cast.home-assistant.io/faq.html)。

## 工作原理

你需要授权 Home Assistant Cast 访问你的 Home Assistant 实例。授权完成后，你就可以在 Chromecast 设备上启动 Home Assistant Cast。接下来，你的 Chromecast 设备将建立与 Home Assistant 实例的直接连接，并让你选择要显示的视图。

Home Assistant Cast 可以：

- 渲染 Lovelace 视图，包括自定义卡片。
- 流式传输实时数据，确保界面始终显示你房屋的最新状态。
- 使用实体卡片内的导航动作或网页链接在视图之间进行导航。
- 当你更新 Lovelace 配置时，立即更新投屏的 Lovelace 界面。

## 关于触控

我们已经成功让触控在 Google Nest Hub 和其他带屏幕的 Google Assistant 设备上正常工作。用于表明我们是触控优化应用的现有配置选项[并不起作用](https://github.com/home-assistant/home-assistant-polymer/blob/98b882d5991e05fae7962d96e5d0f7a5ae773a5b/cast/src/receiver/entrypoint.ts#L18-L30)。我们仍然通过[修改代码](https://github.com/home-assistant/home-assistant-polymer/blob/98b882d5991e05fae7962d96e5d0f7a5ae773a5b/cast/src/receiver/layout/hc-main.ts#L200-L206)实现了触控，这些代码会在 Chromecast 运行我们的接收器应用时被注入到 Home Assistant Cast 网站中。

无法保证触控功能会一直有效，它可能会被屏蔽。它可能在本周、下个月或明年停止工作，也可能永远正常工作。

我希望通过在启用触控的情况下发布它，能够向 Google 表明这是人们想要的功能，而且人们愿意仅仅为此而投入。

**为了让更多人看到，我鼓励大家在 Twitter、Facebook、YouTube 和其他社交媒体上分享 Home Assistant Cast 实际运行的照片和视频，并加上话题标签 `#homeassistantcast`。让我们一起分享这份爱吧！**

## 即将推出和未来计划

8 月 7 日，Home Assistant 0.97 将会发布。该版本将允许从 Home Assistant 前端启动 Home Assistant Cast。你可以通过添加一个新的 `cast` 行来实现，该行可以放置在实体卡片中。

```yaml
# Example entities card configuration
type: entities
entities:
  - type: cast
    name: Lights
    # The path of the view (or number)
    view: lights
    hide_if_unavailable: true
```

这是 Home Assistant Cast 的第一个版本，因此我们专注于实现足以发布的最小功能集。我们还有更多计划：

- 允许从 Home Assistant 本身（而非浏览器）启动 Home Assistant Cast，作为自动化或脚本的一部分。[该功能自 Home Assistant 0.99 起已上线。](/home-assistant/integrations/cast/#home-assistant-cast)
- 将 Home Assistant Cast 用作文本转语音的目标（灵感来自 [@thomasloven 的 lovelace-browser-commander](https://github.com/thomasloven/lovelace-browser-commander)）。
