---
title: 社区亮点
description: 又一期社区精彩内容汇总，包括 Alexa Lightning 技能和 HomeKit 集成。
date: 2016-02-20 01:06:00 -0800
date_formatted: "February 20, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories: Community Video
og_image: /images/blog/2016-02-community-highlights/part-of-the-thing.png
---

Home Assistant 世界一直很忙碌，许多人都在创造很棒的东西。

### Part of the Thing 的家庭自动化演示

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/Mc_29EC3aZw" frameborder="0" allowfullscreen></iframe>
</div>

### Haaska - Home Assistant 的 Alexa 技能适配器

Haaska 允许你使用 Amazon Echo 控制由你的 Home Assistant 实例所公开的灯、开关和场景。这与我们自己的 [Alexa](/home-assistant/integrations/alexa/) 组件不同，因为它会直接让 Amazon Echo 了解这些设备，而不是教它去与 Home Assistant 对话。它不允许你使用自定义语句，但允许你在下达命令时跳过"Ask Home Assistant"这部分：

 - "Alexa, set kitchen to twenty percent"
 - "Alexa, turn on evening scene"
 - "Alexa, turn off bedroom light"

[GitHub 上的 Haaska](https://github.com/auchter/haaska)

### 将 Home Assistant 与 HomeKit 集成

贡献者 Maddox 为 HomeBridge（一个开源的 HomeKit 桥接器）创建了一个插件。这将允许你使用 Apple 设备上的 Siri 来控制你的家。HomeBridge 最近进行了重构，因此你需要通过 homebridge-homeassistant npm 包单独安装该插件。

用于加载 Home Assistant 的 config.json 条目示例：

```json
"platforms": [
    {
        "platform": "HomeAssistant",
        "name": "HomeAssistant",
        "host": "http://192.168.1.50:8123",
        "password": "xxx",
        "supported_types": ["light", "switch", "media_player", "scene"]
    }
]
```

[GitHub 上的 HomeBridge](https://github.com/nfarina/homebridge)
[HomeBridge Home Assistant 插件](https://github.com/maddox/homebridge-homeassistant)

### 使用 Home Assistant 的自定义警报系统

用户 thaijames [在 Home Assistant 论坛中描述](https://community.home-assistant.io/t/controlling-house-alarm-from-ha/67)了他如何使用 Home Assistant、DIY 组件和加菲猫玩偶创建自己的基于 NFC 的警报系统。

<p class='img'>
<img src='/home-assistant/images/blog/2016-02-community-highlights/garfield-nfc.png'>
将你的 NFC 标签贴在加菲猫的肚子上即可解除警报。
</p>
