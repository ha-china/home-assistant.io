---
description: 如何在 Home Assistant 中配置 FireServiceRota 集成的说明。
ha_release: 2020.12
ha_domain: fireservicerota
---

FireServiceRota 是一个功能强大且灵活的消防员可用性、排班和调度系统。
它是荷兰 [BrandweerRooster](https://www.brandweerrooster.nl) 的国际品牌，荷兰有超过 200 个消防站正在使用该系统。

FireServiceRota 集成可为你提供来自当地消防站的实时事故（紧急呼叫）信息，并可根据你的值班安排发送响应。

你需要一个 FireServiceRota 或 BrandweerRooster 账户。

{% caution %}

一句提醒：不要仅仅依赖此集成来处理你的紧急呼叫！

{% endcaution %}

此集成提供以下平台：

- 传感器：传入的紧急呼叫。元数据包含事故位置和文本转语音 URL，*以及其他数据*。该集成使用与服务之间的 WebSocket 客户端连接，以确保将延迟降至最低。
- 二元传感器：你当前的值班状态（通过 FireServiceRota 移动应用和/或网站安排）。
- 开关：在紧急呼叫后启用 30 分钟。“on”表示已确认响应。使用它来自动化你的紧急呼叫响应，节省宝贵的时间。

有关如何使用这些平台编写自动化的信息，请阅读下面的“高级配置”部分。

{% include integrations/config_flow.md %}

## 实体

将创建以下实体类型：

### 事故传感器

这是该集成的主要实体，包含的事故消息作为其 `value`，它有几个属性，如下所述。

| 属性                    | 说明                                                                 |
| ----------------------- | ------------------------------------------------------------------- |
| `trigger`               | 触发器类型，`new` 或 `update`。                                       |
| `state`                 | 事故的状态。                                                          |
| `created_at`            | 事故创建时的日期和时间。                                              |
| `message_to_speech_url` | 包含事故语音文本的 mp3 文件的 URL。                                   |
| `prio`                  | 事故的优先级，`a1`、`a2`、`b1` 或 `b2`。                              |
| `type`                  | 事故类型，例如 `incident_alert`。                                     |
| `responder_mode`        | 响应模式，例如 `available_in_schedule_is_acknowledgment`。            |
| `can_respond_until`     | 接受响应的截止日期和时间。                                            |
| `latitude`              | 事故的纬度。                                                          |
| `longitude`             | 事故的经度。                                                          |
| `address_type`          | 地址类型，例如 `home`。                                               |
| `formatted_address`     | 字符串格式的地址。                                                    |
| `task_ids`              | 设备或任务的 ID。                                                     |

### 值班二元传感器

此实体反映你已安排的值班，值可以是 `on` = 值班，`off` = 无值班。当你没有值班时，响应开关会被禁用，这意味着你无法响应呼叫。

| 属性                    | 说明                                  |
| ----------------------- | ------------------------------------- |
| `start_time`            | 值班安排的开始日期和时间。             |
| `end_time`              | 值班安排的结束日期和时间。             |
| `available`             | `true` 或 `false`。                    |
| `active`                | `true` 或 `false`。                    |
| `assigned_function_ids` | 职能 ID，例如 `540`。                  |
| `skill_ids`             | 技能 ID，例如 `6, 8`。                 |
| `type`                  | 类型，例如 `standby_duty`。            |
| `assigned function`     | 分配的职能，例如 `Chauffeur`。         |

### 事故响应开关

通过此开关，你可以响应事故，既可以手动通过 GUI 控制开关，也可以使用自动化动作。
每收到一次事故，它都会被重置为 `unknown` 值。将其切换到 `on` 表示你发送了响应确认，将其切换回 `off` 表示发送了响应拒绝。

以下属性可用：

| 属性                             | 说明                                  |
| -------------------------------- | ------------------------------------ |
| `user_name`                      | 你的用户名。                          |
| `assigned_skill_ids`             | 分配的技能 ID。                       |
| `responded_at`                   | 你响应的时间。                        |
| `start_time`                     | 事故响应开始时间。                    |
| `status`                         | 响应状态，例如 `pending`。            |
| `reported_status`                | 报告的状态，例如 `shown_up`。         |
| `arrived_at_station`             | `true` 或 `false`。                   |
| `available_at_incident_creation` | `true` 或 `false`。                   |
| `active_duty_function_ids`       | 活动职能 ID，例如 `540`。             |

## 高级配置

通过自动化，你可以配置以下一项或多项有用的动作：

1. 收到紧急事故时发出警报和/或开灯。
2. 在穿衣时使用文本转语音通过媒体播放器播放事故详情。
3. 离家时使用门传感器发送响应确认，或按下按钮让你的队友知道你已经出发。
4. 将 FireServiceRota 仪表盘投射到 Chromecast 设备。（这需要 Nabu Casa 订阅）

这些内容记录如下。

### 自动化示例

```yaml
automation:
  - alias: "Switch on a light when incident is received"
    triggers:
      - trigger: state
        entity_id: sensor.incidents
    actions:
      - action: light.turn_on
        target:
          entity_id: light.bedroom

  - alias: "Play TTS incident details when incident is received"
    triggers:
      - trigger: state
        entity_id: sensor.incidents
        attribute: message_to_speech_url
    conditions:
      - condition: not
        conditions:
          - condition: state
            entity_id: sensor.incidents
            attribute: message_to_speech_url
            state: None
    actions:
      - action: media_player.play_media
        data:
          entity_id: media_player.nest_hub_bedroom
          media_content_id: >
              {{ state_attr('sensor.incidents','message_to_speech_url') }}
          media_content_type: "audio/mp4"

  - alias: "Send response acknowledgement when a button is pressed"
    triggers:
      - trigger: state
        entity_id: switch.response_button
    actions:
      - action: homeassistant.turn_on
        target:
          entity_id: switch.incident_response

  - alias: "Cast FireServiceRota dashboard to Nest Hub"
    triggers: 
      - trigger: homeassistant
        event: start
    actions:
      - action: cast.show_lovelace_view
        data: 
          entity_id: media_player.nest_hub_bedroom
          view_path: fsr
```


### 仪表盘示例

```yaml
panel: true
views:
  - badges: []
    cards:
      - entity: sensor.incidents
        type: entity
      - cards:
          - cards:
              - default_zoom: 15
                entities:
                  - entity: sensor.incidents
                hours_to_show: 0
                type: map
            type: vertical-stack
          - cards:
              - entities:
                  - entity: sensor.incidents
                hours_to_show: 1
                refresh_interval: 0
                type: history-graph
            type: vertical-stack
        type: horizontal-stack
      - content: |
          {{ states('sensor.incidents') }}
        title: Incident
        type: markdown
      - entities:
          - entity: binary_sensor.duty
          - entity: switch.incident_response
        type: entities
    path: fsr
    title: FireServiceRota
    type: horizontal-stack
```

### 屏幕截图

<img src='/home-assistant/images/integrations/fireservicerota/dashboard.png' alt='Example of a FireServiceRota dashboard' class="no-shadow"/> 

此屏幕截图展示了 FireServiceRota 仪表盘可能的样子。

## 调试

当日志级别设置为 `debug` 时，FireServiceRota 集成将记录有关收到的 WebSocket 事故、收集的响应和值班状态以及其他消息的附加信息。将相关行添加到 {% term "`configuration.yaml`" %}：

```yaml
logger:
  default: info
  logs:
    homeassistant.components.fireservicerota: debug
    pyfireservicerota: debug
```
