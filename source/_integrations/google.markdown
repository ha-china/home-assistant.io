---
description: 在 Home Assistant 中使用 Google 日历的说明。
ha_release: 0.33
ha_domain: google
api: Google Calendar API
api_link: https://console.cloud.google.com/apis/library/calendar-json.googleapis.com
---

**Google 日历**（Google Calendar）{% term integration %} 允许您将 [Google 日历](https://calendar.google.com) 连接到 Home Assistant。该集成会添加 {% term calendar %} 实体（entity），显示在*日历*仪表盘上，并可用于基于任意事件的自动化，或仅限于特定匹配条件。

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。目前推荐的做法是为 Google 日历创建 *Web Auth* 凭据，因为
相同的凭据适用于所有 Google 集成。以前，此集成仅支持
*Device Auth*，这些凭据已不再推荐。您可以继续使用 *Device Auth*
凭据，但它们只能用于 Google 日历。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Home Assistant access to Google Calendar:
  description: "**读/写访问权限（可创建事件）**是默认选项，允许 Home Assistant 在您可编辑的日历中创建和删除事件。**只读访问权限**仅读取您的日历。更改后，Home Assistant 会要求您重新登录 Google，以使其访问权限与新设置相匹配。"
{% endconfiguration_basic %}

## 故障排除

如果设置过程失败，并且您看到诸如*身份验证代码已过期，请重试*之类的错误消息，您可以尝试重新执行该流程。您还可以查看日志以获取其他错误消息，这些消息可能表明配置有误，例如无效的客户端 ID 或密钥。

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。

### 视频教程
本视频教程讲解了如何在 Home Assistant 中设置 Google 日历，以及如何基于日历事件触发自动化。

<lite-youtube videoid="r2WbpxKDOD4" videotitle="How To Use Calendar Events in Home Assistant - Tutorial" posterquality="maxresdefault"></lite-youtube>

## 日历实体

*我的日历*（My Calendars）中的每个 Google 日历（[更多信息](https://support.google.com/calendar/answer/37095)）在 Home Assistant 中都表示为一个[日历](/home-assistant/integrations/calendar)实体。

例如，您名为 *Personal* 的日历会被创建为实体 `calendar.personal`。您可以重命名实体，或禁用任何不需要的实体。

## 日历事件自动化

单个日历*事件*（Event）是以下自动化运行的基础，例如：

- 在名为 *Front Yard Light* 的事件*开始*时打开灯
- 在*任意事件开始前 5 分钟*发送通知
- 在名为 *Exercise* 的事件*结束后 30 分钟*停止媒体播放器。

请参阅[日历自动化](/home-assistant/integrations/calendar#automation)了解概览，并阅读有关[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的更多信息，以了解可在条件或动作中使用的信息，例如事件的 `summary`、`description`、`location` 等。

## 日历实体属性

日历实体具有与下一个即将到来的单个事件相关的附加属性。

{% tip %}
使用实体状态和属性比使用日历自动化更容易出错且不够灵活。日历实体本身可能只能跟踪一个即将到来的活动事件，无法处理具有相同开始时间的多个事件或重叠的事件。
{% endtip %}


{% details "Attributes" %}

- **all_day**: 如果是全天事件，则为 `true`/`false`。如果未找到事件，则为 `false`。
- **message**: 事件摘要。
- **description**: 事件描述。
- **location**: 事件地点。
- **start_time**: 事件开始时间。
- **end_time**: 事件结束时间。

{% enddetails %}

{% include integrations/actions.md %}

## 更多配置


{% details "More Configuration" %}

{% warning %}
不建议新用户使用这些设置，因为它们与其他 Home Assistant 功能不兼容，但本文档可供现有用户使用。
{% endwarning %}

该集成支持来自文件 `google_calendars.yaml` 的额外配置，该文件适用于 `2022.06` 版本之前的现有用户。此文件不再自动生成。

{% configuration %}
cal_id:
  description: Google 为此日历*生成*的唯一 ID。
  required: true
  type: string
  default: "**DO NOT CHANGE THE DEFAULT VALUE**"
entities:
  description: 是的，您可以为同一个日历设置多个传感器！
  required: true
  type: list
  keys:
    device_id:
      description: >
        您的所有自动化/脚本将用于引用此设备的名称。
      required: true
      type: string
    name:
      description: 您将在前端看到的传感器名称。
      required: true
      type: string
    search:
      description: 如果设置，将仅对匹配的事件触发。
      required: false
      type: string
    offset:
      description: >
        事件标题中位于数字之前的一组字符，用于指定传感器
        的预触发状态变化。
        其格式应为 HH:MM 或 MM。
      required: false
      type: string
      default: "!!"
    ignore_availability:
      description: "是否应遵守 `free`/`busy` 标志？"
      required: false
      type: boolean
      default: true
{% endconfiguration %}

{% enddetails %}
