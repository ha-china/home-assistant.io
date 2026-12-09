---
title: "Home Assistant Tags"
description: "用 NFC 标签为您的家庭和生活赋能，NFC 现已成为 Home Assistant 中的一等公民。"
date: 2020-09-15 00:01:00
date_formatted: "September 15, 2020"
comments: true
author: Paulus Schoutsen
categories: Announcements
og_image: /images/blog/2020-09-15-home-assistant-tags/social.png
---
![Tag 阅读器照片](/home-assistant/images/blog/2020-09-15-home-assistant-tags/tag-reader.jpg)

自从 [@hoveeman](https://github.com/hoveeman) 两年前发布了[这段视频](https://www.youtube.com/watch?v=AvCseOQidSw)，展示他在家中使用 RFID 卡播放音乐以来，RFID 标签就进入了我的家庭自动化视野。

从那时起，[我的梦想](https://twitter.com/balloob/status/1256728762680393728?s=12)就是让每个 Home Assistant 用户都能轻松使用这项功能。当 [@maddox](https://github.com/maddox) 发布 [Magic Cards](https://github.com/maddox/magic-cards) 时，它已经变得更加易用了。但这仍然是一个独立的应用程序，你必须在 Home Assistant 之外运行它，而且还需要一个单独的 RFID 阅读器。

我们能做得更好吗？是的，我们可以。今天我们推出 <b>Home Assistant Tags</b>。这是我们 iOS、Android、前端、核心和硬件团队之间的一次合作。借助 Home Assistant Tags，我们让可扫描的标签（NFC/RFID）成为 Home Assistant 中的一等公民。轻松读取、写入和自动化！

## 应用程序

官方 Home Assistant 应用已更新并支持 NFC。这大大降低了使用 NFC 标签实现家庭自动化的门槛。现在你只需要标签！

现在，你可以通过应用向标签写入一个特殊的 Home Assistant URL。当你用手机靠近其中一个标签时，它会触发 Home Assistant 应用，并将标识符发送到你的 Home Assistant 实例进行处理。标签不与写入它们的手机绑定，任何手机都可以扫描它们。

感谢 [@David-Development](https://github.com/david-development) 为 Android 应用添加的 NFC 支持，以及 [@zacwest](https://github.com/zacwest) 为 iOS 应用添加的 NFC 支持。

<div class="videoWrapper">
  <iframe width="853" height="480" src="https://www.youtube-nocookie.com/embed/Xc120lClUgA" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
</div>

{% note %}
只有 iPhone XS、XR 和 iPhone 11 或更新机型支持后台 NFC 标签读取。
{% endnote %}

## 独立 Tag 阅读器

拥有移动标签阅读器很棒，但还有更多！最初引起我兴趣的 RFID 点唱机使用的是专用的 RFID 阅读器。这个 RFID 阅读器连接到一台运行脚本的 Raspberry Pi 上，用于读取标签并将其发送到 Home Assistant。

<p class="img">
  <img src="/home-assistant/images/blog/2020-09-15-home-assistant-tags/old-system.jpg" alt="Photo of the old system">
  旧系统的照片。
</p>

这些方案效果很好，但体积庞大，而且需要硬件技能和技术知识才能搭建。制作一个阅读器的硬件成本大约为 30 美元（RFID 阅读器 + Raspberry Pi 0），但这只是一个房间的费用。如果你想要更多房间呢？成本会迅速增加。

[@adonno](https://github.com/adonno) 在 [@MagnusO](https://github.com/magnusoverli) 的帮助下，一直在开发一款基于 [ESPHome](https://www.esphome.io) 的更小的标签阅读器。它由 ESP8266 芯片和 PN532 NFC 模块供电，外壳是 3D 打印的。

由于它由 ESPHome 驱动，设置起来非常简单。通电后，它会创建一个接入点，让你添加 WiFi 配置。之后 Home Assistant 会自动发现它，你就可以开始扫描标签了。

![带有橙色点缀的标签阅读器照片](/home-assistant/images/blog/2020-09-15-home-assistant-tags/orange-reader.jpg)

独立标签阅读器的好处在于它们专属于某个房间。这意味着当扫描音乐卡时，自动化知道在哪个房间执行操作，并可以选择正确的媒体播放器。这使得制作可以在每个房间使用的卡片变得非常容易。

这个标签阅读器是开源的，[可在 GitHub 上获取](https://github.com/adonno/tagreader)。你可以自己制作一个，也可以购买 Adonno [出售](https://adonno-crafts.myshopify.com/)的成品或 DIY 套件。

## 在 Home Assistant 0.115 中管理标签

感谢 [@bramkragten](https://github.com/bramkragten) 和 [@dmulcahey](https://github.com/dmulcahey)，Home Assistant 0.115 将包含一个全新的标签管理器。在这个界面上，你可以创建新标签、查看已扫描的标签，并可以轻松地为每个标签创建自动化。新界面与移动应用紧密集成，只需点击一个按钮，就可以将现有 ID 写入新标签。

![Home Assistant 中的标签用户界面](/home-assistant/images/blog/2020-09-15-home-assistant-tags/tag-ui.gif)

## 打造 RFID 点唱机

以上所有内容都为我们打造自己的点唱机做好了准备。我们可以使用 Home Assistant 0.115 中即将推出的一些酷炫新功能，只需几行 YAML 即可完成：

{% raw %}

```yaml
# Note, this is using new automation features introduced in Home Assistant 0.115
automation:
- id: handle_tag_scan
  alias: "Handle Tag Scan"
  mode: single
  # Hide warnings when triggered while in delay.
  max_exceeded: silent
  variables:
    # Map scanner device ID to media player entity ID
    media_players:
      0e19cd3cf2b311ea88f469a7512c307d: media_player.spotify_balloob
    # Map tag ID to content
    tags:
      A7-6B-90-5F:
        media_content_id: spotify:album:0h2knr6qpiAq0tV5ri5JMF
        media_content_type: album
      04-B1-C6-62-2F-64-80:
        media_content_id: spotify:playlist:0OtWh3u6fZrBJTQtVBQWge
        media_content_type: playlist
  trigger:
    platform: event
    event_type: tag_scanned
  condition:
    # Test that we support this device and tag
    - "{{ trigger.event.data.tag_id in tags }}"
    - "{{ trigger.event.data.device_id in media_players }}"
  action:
    - variables:
        media_player_entity_id: "{{ media_players[trigger.event.data.device_id] }}"
        media_content_id: "{{ tags[trigger.event.data.tag_id].media_content_id }}"
        media_content_type: "{{ tags[trigger.event.data.tag_id].media_content_type }}"
    - service: media_player.play_media
      target:
        entity_id: "{{ media_player_entity_id }}"
      data:
        media_content_id: "{{ media_content_id }}"
        media_content_type: "{{ media_content_type }}"
    - delay: 2 # timeout before we allow processing next scan
```

{% endraw %}

<p class='img'>
<img src='/home-assistant/images/blog/2020-09-15-home-assistant-tags/cards.jpg' alt='Photo of printed NFC cards'>
打印的 NFC 卡片。<a href="/home-assistant/integrations/tag/#printing-tags">了解如何制作它们</a>
</p>

## 开始扫描吧！

有了这些新功能，你将能够做很多很酷的事情。给自己准备一些 [NFC 标签](https://www.amazon.com/dp/B07N38MMTT)或 [NFC 卡片](https://www.amazon.com/dp/B074M9J5L3)来开始吧。以下是一些灵感：

- 用于播放音乐的 NFC 卡片
- 贴在书上的 NFC 贴纸，播放祖父母朗读这本书的录音
- 用于激活房间内场景的 NFC 标签
- 用于在厨房屏幕上打开食谱的 NFC 卡片
- 用于允许进入你家的 NFC 标签

<div class="videoWrapper">
  <iframe width="853" height="480" src="https://www.youtube-nocookie.com/embed/sF83ZK9kFL4" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
</div>
