---
description: 关于如何在 Home Assistant 中开始使用标签（tag）的说明
ha_release: 0.115
ha_domain: tag
---

<p class='img'>
<img src="/home-assistant/images/blog/2020-09-15-home-assistant-tags/tag-reader.jpg" alt="Home Assistant 的标签读取器">
<a href="https://github.com/adonno/tagreader">Home Assistant 的标签读取器</a>
</p>

Home Assistant 允许使用标签来自动化任何事情。Home Assistant 兼容任何类型的标签。我们的移动应用开箱即支持 NFC 标签，但任何能够读取 ID 的设备都可以使用。

为了让家中的每个人都能使用标签，还有一个可与 Home Assistant 配合使用的[独立标签读取器](https://github.com/adonno/tagreader)。

## 写入你的第一个标签

开始使用标签最简单的方法，是配合官方 Home Assistant 移动应用使用 NFC 标签（[贴纸](https://www.amazon.com/dp/B07N38MMTT)、[卡片](https://www.amazon.com/dp/B074M9J5L3)）。写入卡片后，用手机靠近它即可扫描。

<lite-youtube videoid="Xc120lClUgA" videotitle="Writing a tag (iOS)" posterquality="hqdefault"></lite-youtube>

{% important %}
只有 iPhone XS、XR 和 iPhone 11 或更新机型支持后台 NFC 标签读取。
{% endimportant %}

<lite-youtube videoid="xE7wm1bxRLs" videotitle="Writing a tag (Android)" posterquality="hqdefault"></lite-youtube>

## 管理标签

Home Assistant 有一个专门的面板，允许你管理标签。你可以添加名称、创建自动化或删除它们。如果你从移动应用中打开标签仪表盘，还可以将它们直接写入标签。

![Home Assistant 中的标签用户界面](/home-assistant/images/blog/2020-09-15-home-assistant-tags/tag-ui.gif)

### 删除标签

要删除一个标签：

1. 前往 {% my tags title="**设置** > **标签**" %}。
2. 选择要删除的标签。
3. 在对话框中，选择 **删除**，然后确认。

要一次删除多个标签：

1. 前往 {% my tags title="**设置** > **标签**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式** 按钮。
3. 选择要删除的标签。
4. 在列表顶部的栏中，选择 **删除**，然后确认。
   - 结果：所选标签将被永久删除。
   - 如果某些标签无法删除，会弹出对话框告知你。其他标签仍会被删除。详情请查看系统日志。

## 实体

每张卡片都会自动创建一个 `tag` 实体（entity）。这对于自动化或在仪表盘上显示卡片上次被扫描的时间非常有用。

状态以日期时间字符串格式显示卡片上次被扫描的时间。例如，`2013-09-17T07:32:51.095+00:00`

### 属性

- **标签 ID**：创建标签时设置的标识。
- **上次扫描设备 ID**：上次是哪个设备扫描了该标签，在自动化中根据扫描标签的设备执行不同操作时非常有用。

{% include integrations/triggers.md %}

## 打造一个 RFID 点唱机

标签最有趣的应用之一，就是在客厅里选音乐。为了让这件事变得超级简单，你可以使用下面的自动化：

```yaml
automation:
- alias: "Handle Tag Scan"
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
  triggers:
    - trigger: event
      event_type: tag_scanned
  conditions:
    # Test that we support this device and tag
    - "{{ trigger.event.data.tag_id in tags }}"
    - "{{ trigger.event.data.device_id in media_players }}"
  actions:
    - variables:
        media_player_entity_id: "{{ media_players[trigger.event.data.device_id] }}"
        media_content_id: "{{ tags[trigger.event.data.tag_id].media_content_id }}"
        media_content_type: "{{ tags[trigger.event.data.tag_id].media_content_type }}"
    - action: media_player.play_media
      target:
        entity_id: "{{ media_player_entity_id }}"
      data:
        media_content_id: "{{ media_content_id }}"
        media_content_type: "{{ media_content_type }}"
    - delay: 2 # timeout before we allow processing next scan
```

要找到你的扫描仪设备 ID，请打开 {% my tools_events title="**设置** > **工具** > **事件**" %}，选择 **监听事件** 并订阅 `tag_scanned`。
然后在读取器上扫描一个标签，并记下 `data` 部分中的 `device_id`。

## 打印标签

NFC 标签有多种不同的形状和格式。[NFC 贴纸](https://www.amazon.com/dp/B07N38MMTT)非常适合让现有物品变得可扫描，比如书籍或照片。另一个有趣的用例是使用可打印的 NFC 卡片。这些卡片的一大优点是非常易于使用，就连 1 岁的孩子也能使用。

要开始打印卡片，你需要以下硬件：

- [Canon TS702a 喷墨打印机](https://www.amazon.com/TS702a-Compact-Connected-Inkjet-Printer/dp/B09TG8F4YS/)
- [兼容的卡片打印托盘](https://www.amazon.com/dp/B07T28MXMK)
- [可打印的 NFC 卡片](https://www.amazon.com/dp/B072FK4RZD)

上述托盘和卡片的卖家还提供了一个[证件卡打印应用](https://brainstormidsupply.com/try-id-maker/)，用于准备可打印的 PDF。它完全在你的浏览器中运行，不会向其服务器发送任何数据。如果你使用的是上述设备，请选择 Canon MP 托盘作为打印介质。

祝你打印愉快！

![NFC 卡片](/home-assistant/images/blog/2020-09-15-home-assistant-tags/cards.jpg)

## 标签扫描事件

当标签被扫描时，会触发 `tag_scanned` 事件。该事件包含以下值：

| 值 | 描述 |
| - | - |
| `tag_id` | 标签的标识符。用它来决定要做什么。
| `name` | 标签的名称。名称不是唯一的，多个标签可以有相同的名称。
| `device_id` | 扫描标签的设备在设备注册表中的标识符。用它来决定在哪里执行操作。
