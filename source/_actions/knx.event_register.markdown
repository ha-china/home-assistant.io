---
title: "注册 knx_event"
action: knx.event_register
domain: knx
description: "在 knx_event 过滤器中添加或移除组地址。"
related_actions:
  - knx.send
  - knx.read
  - knx.exposure_register
---

**KNX: Register knx_event** 动作会在 `knx_event` 过滤器中添加或移除组地址。当一个组地址被注册后，发送到该地址的电报会在 Home Assistant 事件总线上触发一个 `knx_event`，你可以将其用作自动化触发器。

当你想要对未建模为实体的 KNX 地址做出反应，并且只在特定时间通过动态注册和注销它们来实现时，这个功能非常有用。

通过 {% term "configuration.yaml" %} 中的 `event` 键配置的组地址始终处于活动状态，无法通过此动作移除。更多详情，请参阅[事件](/home-assistant/integrations/knx/#events)部分。

{% tip %}

此动作主要面向蓝图创建者，以及用于动态注册组地址。要在自动化中对电报做出反应，请改用 [KNX 电报](/home-assistant/integrations/knx/#telegram-trigger)触发器。

{% endtip %}

{% include actions/ui_header.md %}

要从自动化或脚本中注册组地址：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **KNX: Register knx_event**。
6. 输入要注册的 **Group address**。可选地，设置一个 **Value type** 来解码有效载荷，或者打开 **Remove event registration** 来移除该地址。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

{% options_ui %}
Group address:
  description: 要添加或移除的组地址。提供列表可注册多个组地址。
  required: true
Value type:
  description: 如果设置，有效载荷将按给定的 DPT 解码，并写入事件数据的 `value` 键。KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
  required: false
Remove event registration:
  description: 如果打开，组地址将从过滤器中移除。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `knx.event_register`。一个基本示例如下：

{% example %}
action: |
  action: knx.event_register
  data:
    address: "0/4/20"
{% endexample %}

这会注册组地址 `0/4/20`，使发送到该地址的电报触发一个 `knx_event`。

### YAML 中的选项

{% options_yaml %}
address:
  description: >
    要添加或移除的组地址。列表可注册多个组地址。
  required: true
  type: [string, list]
type:
  description: >
    如果设置，有效载荷将按给定的 DPT 解码，并写入事件数据的
    `value` 键。KNX 传感器类型是有效值。请参阅
    [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
  required: false
  type: [string, integer]
remove:
  description: >
    如果设置为 `true`，组地址将从过滤器中移除。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在启动时注册组地址

此自动化在 Home Assistant 启动时注册一个窗帘移动组地址，使其电报触发一个你可以据此采取行动的 `knx_event`。

{% details "YAML example for registering a group address on startup" %}

{% example %}
automation: |
  alias: "Register KNX event on startup"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: knx.event_register
      data:
        # Cover move trigger
        address: "0/4/20"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
