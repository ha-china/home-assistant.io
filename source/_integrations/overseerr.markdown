---
description: 有关如何将 Seerr 与 Home Assistant 配置的说明。
ha_release: 2025.2
ha_domain: overseerr
---

Seerr 是一项允许您管理媒体请求，并将这些媒体请求与 Plex、Jellyfin、Radarr 和 Sonarr 集成的服务。**Seerr** {% term integration %} 允许您集成您的 [Seerr](https://seerr.dev/) 实例。该集成向后兼容 [Overseerr](https://github.com/sct/overseerr)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
    description: "您的 Seerr 实例的 URL。"
    required: true
    type: string
API key:
    description: "您的 Seerr 实例的 API 密钥，可以在 Seerr 设置中找到。"
    required: true
    type: string
{% endconfiguration_basic %}

## 支持的版本

本集成支持最新版本的 Seerr。

## 支持的功能

Seerr 集成为 Home Assistant 提供了若干实体（entity）。
以下是这些实体的概览。

### 事件

Seerr 提供了一个用于媒体相关更新的事件（event）实体。
该实体可能的事件有：
 - `pending`
 - `approved`
 - `available`
 - `failed`
 - `declined`
 - `auto_approved`

与请求相关的数据存储在属性中。

### 传感器

该集成为存储在 Seerr 中的请求和问题提供统计数据。

#### 请求传感器

包括以下传感器：
 - 总请求数
 - 电影请求数
 - 电视请求数
 - 待处理请求数
 - 已拒绝请求数
 - 处理中请求数
 - 可用请求数

#### 问题传感器

包括以下传感器：
 - 总问题数
 - 打开的问题数
 - 已关闭的问题数
 - 视频问题数
 - 音频问题数
 - 字幕问题数

{% include integrations/actions.md %}

## 使用场景

该集成可用于构建自动化（automation），以帮助您接收新媒体请求和问题的通知。

## 自动化示例

{% details "有新请求时向我发送推送通知" %}

```yaml
alias: "Overseerr push notification"
description: "Send me a push notification on a new media request"
triggers:
  - trigger: state
    entity_id:
      - event.overseerr_last_media_event
    not_from:
      - unknown
      - unavailable
conditions:
  - condition: template
    value_template: >-
      {{ state_attr('event.overseerr_last_media_event', 'event_type') ==
      'pending' }}
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    metadata: {}
    data:
      message: >-
        {{ state_attr('event.overseerr_last_media_event', 'subject') }} has been
        requested
```
{% enddetails %}

{% details "当打开的问题数超过阈值时发送通知" %}

```yaml
alias: "Notify when too many open issues"
description: "Alert when open issues in Overseerr exceed 10"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_open_issues
    above: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Warning: {{ states('sensor.overseerr_open_issues') }} open issues in Overseerr!
      title: "High Issue Count"
```
{% enddetails %}

{% details "使用统计传感器跟踪音频问题趋势" %}

```yaml
alias: "Monitor audio issue trends"
description: "Create a statistics sensor to track audio issue trends over time"
sensor:
  - platform: statistics
    name: "Audio Issues Statistics"
    entity_id: sensor.overseerr_audio_issues
    state_characteristic: mean
    max_age:
      days: 7
    sampling_size: 100
```
{% enddetails %}

{% details "当视频问题激增时发出警报" %}

```yaml
alias: "Video issues spike alert"
description: "Notify when video issues increase significantly"
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.overseerr_video_issues
    above: 5
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: >-
        Video issues are elevated: {{ states('sensor.overseerr_video_issues') }} issues detected
      title: "Video Quality Alert"
```
{% enddetails %}

{% details "每日问题报告" %}

```yaml
alias: "Daily Overseerr issue summary"
description: "Send a daily report of all issue types"
triggers:
  - trigger: time
    at: "09:00:00"
conditions:
  - condition: numeric_state
    entity_id: sensor.overseerr_total_issues
    above: 0
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Overseerr Daily Report"
      message: >-
        Total Issues: {{ states('sensor.overseerr_total_issues') }}
        Open: {{ states('sensor.overseerr_open_issues') }}
        Closed: {{ states('sensor.overseerr_closed_issues') }}
        Video: {{ states('sensor.overseerr_video_issues') }}
        Audio: {{ states('sensor.overseerr_audio_issues') }}
        Subtitle: {{ states('sensor.overseerr_subtitle_issues') }}
```
{% enddetails %}

{% details "为字幕问题创建仪表盘徽章" %}

```yaml
type: entity
entity: sensor.overseerr_subtitle_issues
name: Subtitle Issues
icon: mdi:subtitles
```
{% enddetails %}

## 数据更新

在加载集成时，它会尝试在 Seerr 中配置 webhook，以便向 Home Assistant 提供更新。
这使该集成成为一种基于推送的集成。

当集成收到有关请求的更新时，它会更新统计数据以确保其保持最新。
此外，该集成每 5 分钟检查一次更新。

## 已知限制

使用该集成存在一些已知的限制：
- Seerr 同一时间只能设置一个 webhook。
这意味着同一时间您只能将一个 Home Assistant 实例连接到您的 Seerr 实例。
- 该集成无法在开启 <abbr title="cross-site request forgery">CSRF</abbr> 保护的情况下正常工作。请在 Overseerr 中前往 **Settings**（设置）并关闭 **CSRF Protection**（CSRF 保护）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

{% details "注册 Seerr webhook 失败" %}

请确保您的 Seerr 实例能够访问您的 Home Assistant 实例。
{% enddetails %}
