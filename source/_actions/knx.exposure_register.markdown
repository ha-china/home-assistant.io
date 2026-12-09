---
title: "暴露到 KNX 总线"
action: knx.exposure_register
domain: knx
description: "添加或删除到 KNX 总线的暴露。"
related_actions:
  - knx.send
  - knx.read
  - knx.event_register
---

**KNX: 暴露到 KNX 总线**动作会添加或删除一个暴露（exposure），用于将 Home Assistant 实体的状态或属性发送到 KNX 组地址。注册后，状态和属性的更新会被写入总线，并且针对该地址的 GroupValueRead 请求会得到应答。

当您希望其他 KNX 设备对 Home Assistant 的值做出反应或读取这些值，并且希望动态管理这些暴露而不是预先全部定义时，此动作非常有用。

通过 {% term "configuration.yaml" %} 定义的暴露无法使用此动作删除。每个地址只能注册一个暴露。更多详情以及其他暴露选项（如 `value_template`、`cooldown`、`periodic_send` 和 `respond_to_read`），请参阅[将实体状态、实体属性或时间暴露到 KNX 总线](/home-assistant/integrations/knx/#exposing-entity-states-entity-attributes-or-time-to-knx-bus)部分。

{% tip %}

此动作主要面向蓝图创建者，用于动态注册暴露。对于需要持续运行的暴露，请改为通过 UI 或 YAML 的暴露配置进行设置。

{% endtip %}

{% include actions/ui_header.md %}

要在自动化或脚本中注册一个暴露：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **KNX: 暴露到 KNX 总线**。
6. 输入**组地址**、**值类型**和要暴露的**实体**。可选地，设置**实体属性**和**默认值**，或开启**移除暴露**以删除该暴露。
7. 选择**保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### UI 中的选项

{% options_ui %}
Group address:
  description: 状态或属性更新发送到的组地址，同时也是应答 GroupValueRead 请求的地址。
  required: true
Value type:
  description: 报文编码所使用的 DPT。`binary` 和所有 KNX 传感器类型都是有效值。类型列表请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分。
  required: true
Entity:
  description: 要暴露其状态或属性的实体。
  required: true
Entity attribute:
  description: 要发送到 KNX 总线的实体属性。如果未设置，则发送状态。例如，对于灯，状态是开或关，而 `brightness` 属性则暴露其亮度。
  required: false
Default value:
  description: 当状态或属性值不可用时发送到总线的值。例如，状态为关的灯没有亮度属性，因此可以使用默认值 `0`。如果未设置，则不发送任何值，GroupValueRead 请求将返回最后已知的值。
  required: false
Remove exposure:
  description: 如果开启，则移除该暴露。移除时只需要组地址。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `knx.exposure_register`。一个基本示例如下：

{% example %}
action: |
  action: knx.exposure_register
  data:
    address: "1/1/0"
    type: percentU8
    entity_id: light.living_room
    attribute: brightness
    default: 0
{% endexample %}

这会将 `light.living_room` 的亮度暴露到组地址 `1/1/0`。

### YAML 中的选项

{% options_yaml %}
address:
  description: >
    状态或属性更新发送到的组地址，同时也是应答 GroupValueRead
    请求的地址。
  required: true
  type: string
type:
  description: >
    报文编码所使用的 DPT。`binary` 和所有 KNX 传感器类型都是有效值。
    类型列表请参阅
    [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分。
  required: true
  type: string
entity_id:
  description: >
    要暴露其状态或属性的实体。
  required: true
  type: string
attribute:
  description: >
    要发送到 KNX 总线的实体属性。如果未设置，则发送状态。
  required: false
  type: string
default:
  description: >
    当状态或属性值不可用时发送到总线的值。如果未设置，则不发送任何值，
    GroupValueRead 请求将返回最后已知的值。
  required: false
  type: [string, integer, float]
remove:
  description: >
    如果设置为 `true`，则移除该暴露。移除时只需要 `address`。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
