---
title: "推送警报状态"
action: ifttt.push_alarm_state
domain: ifttt
description: "更新 IFTTT 警报控制面板的状态。"
related_actions:
  - ifttt.trigger
---

使用此动作告诉 Home Assistant 您通过 [IFTTT](/home-assistant/integrations/ifttt/) 控制的警报系统的当前状态。它会更新 [IFTTT 警报控制面板](/home-assistant/integrations/alarm_control_panel.ifttt/) 的状态，而不会向警报系统本身发送任何内容。

仅当您在 {% term "`configuration.yaml`" %} 文件中设置了 IFTTT 警报控制面板时，此动作才可用。

{% include actions/ui_header.md %}

要从自动化或脚本中推送警报状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IFTTT: Push alarm state**。
6. 在 **Entity ID** 中，选择 IFTTT 警报控制面板。
7. 在 **State** 中，输入新状态，例如 `armed_away`。
8. 选择 **Save**。

此动作不支持目标。您需要改用 **Entity ID** 选项来选择警报控制面板。

### UI 中的选项

{% options_ui %}
Entity ID:
  description: 要更新的 IFTTT 警报控制面板。
  required: true
State:
  description: "警报的新状态：`disarmed`、`armed_home`、`armed_away` 或 `armed_night`。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ifttt.push_alarm_state`。一个基本示例如下：

{% example %}
action: |
  action: ifttt.push_alarm_state
  data:
    entity_id: alarm_control_panel.home
    state: armed_away
{% endexample %}

这会将 `alarm_control_panel.home` 的状态设置为 armed away（离家布防）。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要更新的 IFTTT 警报控制面板（一个或多个）。
  required: true
  type: [string, list]
state:
  description: "警报的新状态：`disarmed`、`armed_home`、`armed_away` 或 `armed_night`。"
  required: true
  type: string
{% endoptions_yaml %}

## 温馨提示

- 大多数情况下，IFTTT 会替您调用此动作。当您的警报系统状态发生变化时，IFTTT 小程序（applet）会向 Home Assistant 发送一个 Web 请求。请参阅[所需的 IFTTT 小程序](/home-assistant/integrations/alarm_control_panel.ifttt/#required-ifttt-applets)。
- 其他警报状态（如 `triggered` 或 `pending`）会被忽略。
- 此动作仅更改 Home Assistant 显示的内容。要对警报系统进行布防或撤防，请使用常规的警报控制面板动作，它们会向 IFTTT 发送一个事件。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
