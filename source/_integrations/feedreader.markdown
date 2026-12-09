---
description: 将 RSS 订阅源集成到 Home Assistant 的说明。
ha_release: 0.18
ha_domain: feedreader
related:
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
    title: 定义自定义轮询间隔
---

添加一个 RSS/Atom 订阅源阅读器，每小时轮询订阅源，并将新条目发送到事件总线。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
    description: 你想要集成的 RSS/Atom 订阅源的 URL。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Maximum feed entries:
  description: 从每个订阅源中提取的最大条目数。
{% endconfiguration_basic %}

## 用法

### 自动化

Feedreader 事件可以开箱即用地用于{% term trigger %}自动化动作，例如：

```yaml
automation:
  - alias: "Trigger action when new element(s) in RSS feed"
    triggers:
      - trigger: event
        event_type: feedreader
    actions:
      - action: script.turn_on
        target:
          entity_id: script.my_action
```

```yaml
automation:
  - alias: "Send notification of RSS feed title when updated"
    triggers:
      - trigger: event
        event_type: feedreader
        event_data:
          feed_url: "https://hasspodcast.io/feed/podcast"
    actions:
      - action: persistent_notification.create
        data:
          title: "New HA Podcast available"
          message: "New Podcast available - {{ as_timestamp(now()) | timestamp_custom('%I:%M:%S %p %d%b%Y', true) }}"
          notification_id: "{{ trigger.event.data.title }}"
```

`trigger.event.data` 变量至少包含以下键，根据所配置订阅源提供的数据，可能还会有更多键。

| 键 | 描述 |
| --- | --- |
| `trigger.event.data.link` | 此订阅源条目的 URL。 |
| `trigger.event.data.title` | 此订阅源条目的标题。 |
| `trigger.event.data.description` | 此订阅源条目的描述。 |
| `trigger.event.data.content` | 此订阅源条目的内容。 |

### 事件实体

每个已配置的订阅源都会创建一个{% term "Event entity" %}实体，它始终代表该订阅源的最新条目。

### 视频教程

此视频教程讲解了如何设置订阅源阅读器，并在 Home Assistant 的仪表盘上显示新闻订阅源条目列表。

<lite-youtube videoid="wqmLnjWQ4eY" videotitle="Show RSS News feeds on your Dashboard in Home Assistant!" posterquality="maxresdefault"></lite-youtube>

### 事件监听器

对于更高级的用例，可以改用一个注册到 `feedreader` {% term Event %} 类型的自定义集成：

```python
EVENT_FEEDREADER = "feedreader"
hass.bus.listen(EVENT_FEEDREADER, event_listener)
```

要开始开发自定义集成，请参阅[开发者](/home-assistant/developers)文档。

### 其他示例

如需一个开箱即用的 Feedreader 完整打包示例，你可以使用 [PodCast notifier](https://github.com/CCOSTAN/Home-AssistantConfig/blob/22c19375ac5dcb49e0648aa16c431537407aa5e4/config/packages/hasspodcast.yaml)。

## 移除集成

{% include integrations/remove_device_service.md %}
