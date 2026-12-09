---
title: "你好 PushBullet，很高兴与你对话"
description: "介绍全新的 notify 组件和 PushBullet 平台"
date: 2015-01-04 13:29:07 -0800
date_formatted: January 4, 2015
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

Home Assistant 有一段时间缺少的一个功能就是与用户沟通的方式。当发生重要事件时收到一条消息岂不是很好，比如家里没人的时候灯却被打开了？由于 Home Assistant 前端是以手机上的 Web 应用的形式运行的，我们没有办法把自己推到前台。这就是全新的 notify 组件的用武之地，它由 PushBullet 提供支持。

全新的 notify 组件会接收消息并告知用户。目前它由非常出色的 [PushBullet](https://www.pushbullet.com/) 提供支持，但也可以轻松添加任何其他消息平台。

<p class='img'>
  <img src='/home-assistant/images/screenshots/pushbullet_moto360.png' />
  由 simple_alarm 组件触发的消息在 Moto360 上由 PushBullet 显示。
</p>

请继续阅读，了解如何启用 notify 组件并将其与其他组件集成。

<!--more-->

### 启用 notify 组件

要启用全新的 notify 组件，请将以下内容添加到你的 `home-assistant.conf` 中：

```conf
[notify]
platform=pushbullet
api_key=ABCDEFGHJKLMNOPQRSTUVXYZ
```

你可以从 [PushBullet.com 上的账户页面](https://www.pushbullet.com/#settings/account) 获取你的 API 密钥。

### 从你的组件发送消息

要能够发送消息，notify 组件必须已加载并成功初始化。

```python
import homeassistant.loader as loader

def setup(hass, config):
    notify = loader.get_component('notify')
    notify.send_message(hass, "Hello from my component!")
```
