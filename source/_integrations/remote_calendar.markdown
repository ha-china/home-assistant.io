---
description: 在 Home Assistant 中使用远程日历的说明。
ha_release: 2025.4
ha_domain: remote_calendar
---

**Remote calendar** {% term integration %} 集成允许您在 Home Assistant 中读取日历，以驱动自动化。

## 已知限制

该集成支持 HTTP Basic Authentication，但无法连接到需要其他特殊标头的资源。

## 安装说明

{% include integrations/config_flow.md %}

请在配置流程中提供以下信息。

{% configuration_basic %}
Calendar Name:
    description: "日历的名称，您可以随意选择一个名称。
    例如：`Home Assistant Events`"
Calendar URL:
    description: "远程日历的 URL。例如：`https://calendar.google.com/calendar/ical/p07n98go11onamd08d0kmq6jhs%40group.calendar.google.com/public/basic.ics`"
Verify SSL certificate:
  description: "通过 HTTPS 连接时启用 SSL 证书验证。"
{% endconfiguration_basic %}

如果日历 URL 需要身份验证，系统将在额外的设置步骤中提示您输入用户名和密码。

{% configuration_basic %}
Username:
    description: "用于 HTTP Basic Authentication 的用户名。"
Password:
    description: "用于 HTTP Basic Authentication 的密码。"
{% endconfiguration_basic %}

## 数据更新

在集成启动时，我们会从远程获取数据。如果更新失败，集成会再次尝试获取数据。之后，日历的更新间隔设置为每 24 小时一次。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}
## 支持的功能

该集成仅支持读取日历。日历实体（entity）具有表示下一个即将发生的事件（仅限一个）的状态和属性。日历的所有事件都可以显示在日历仪表盘（dashboard）中。

### 已取消的事件

日历可以保留已取消的事件而不是将其删除。Home Assistant 会将其排除在外：它不会出现在日历中，不会改变日历实体的状态，也不会触发[日历自动化](/home-assistant/integrations/calendar/#automation)。

## 日历事件自动化

单个日历*事件*可以驱动如下自动化：

- 在名为*垃圾回收*的事件*开始**前 12 小时*通知我。

请参阅[日历自动化](/home-assistant/integrations/calendar#automation)了解概览，并阅读有关[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的更多信息，了解可在条件或动作中使用的信息，例如事件的 `summary`、`description`、`location` 等。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
