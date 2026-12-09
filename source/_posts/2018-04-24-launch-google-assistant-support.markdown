---
title: "我们的 Google Assistant 技能已上线！"
description: "Home Assistant Link 的 Google Assistant 集成现已向所有人开放。"
date: 2018-04-24 00:01:00
date_formatted: "April 24, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2018-04-google-assistant/google-assistant-home-assistant.png
---

<p class='img'>
  <img
    src='/home-assistant/images/blog/2018-04-google-assistant/google-assistant-home-assistant.png'
    alt='Home Assistant logo 和 Works with the Google Assistant 徽章'
  />
</p>

猜猜看？没错，我们的 Google Assistant 智能家居（Smart Home）技能已经上线了！名字有点长，但它意味着你现在可以通过任何支持 Google Assistant 的设备来控制你的 Home Assistant 设备，只需说一句"Ok Google，打开灯"即可。

开始使用：

 - [启用 Home Assistant Link](/home-assistant/cloud/#enabling-the-cloud)（以前称为 Home Assistant Cloud）
 - 安装我们的 Google Assistant 技能。截至撰写本文时，该链接尚未上线：你可以打开 Google Home 应用 -> Home Control，点击右下角的蓝色 +，然后在列表中找到 Hass.io。
 - 可选：[调整暴露给 Google Assistant 的设备](/home-assistant/cloud/google_assistant/)。

注意事项：

 - 该技能名为 Hass.io，但同样适用于普通的 Home Assistant。取这个名字是为了避免 Home Assistant、Google Assistant 和 Google Home 之间的混淆。
 - 适用于 Home Assistant 0.65.6 或更高版本。
 - 所有消息处理均在本地完成，并且是[开源的](https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/google_assistant/trait.py)。
 - 如果你有带 Google Assistant 的 Android 设备，也可以控制你的设备。
 - Home Assistant 0.68 将在 Link 配置面板中添加一个按钮，用于触发同步可用设备。

Home Assistant Link 目前仍处于公开测试阶段，可免费使用。公开测试期已延长至 6 月 1 日。非常感谢 [Quadflight] 提供 Google 用于实体测试的 Raspberry Pi，也感谢 [Arsaboo] 协助测试。

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/TQ3CoEHz5Xs" frameborder="0" allowfullscreen></iframe>
</div>

[Quadflight]: https://github.com/quadflight
[Arsaboo]: https://github.com/arsaboo
