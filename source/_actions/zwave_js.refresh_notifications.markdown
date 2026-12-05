---
title: "刷新节点上的通知"
action: zwave_js.refresh_notifications
domain: zwave_js
description: "刷新支持 Notification Command Class 的 Z-Wave 节点上的通知。"
---

使用此动作刷新支持 Notification Command Class 的 Z-Wave 设备上指定类型的通知。当您想确保 Home Assistant 拥有该设备的最新通知状态时，此功能非常实用。

正确使用此动作需要具备 Z-Wave 的专业知识，例如 Z-Wave 规范中的通知类型和事件编号。

您可以将此动作指向一个或多个实体、设备或区域。必须至少提供其中一项。

{% include actions/ui_header.md %}

要在自动化或脚本中刷新通知：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Z-Wave: Refresh notifications on a node**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置 **Notification Type**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Area ID(s):
  description: 要指向的区域。该区域内的所有 Z-Wave 设备和实体都会被指向。
  required: false
Device ID(s):
  description: 要指向的设备。
  required: false
Entity ID(s):
  description: 要指向的实体。
  required: false
Notification Type:
  description: Z-Wave 规范中定义的通知类型编号。
  required: true
Notification Event:
  description: Z-Wave 规范中定义的通知事件编号。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.refresh_notifications`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.refresh_notifications
  target:
    entity_id: binary_sensor.front_door
  data:
    notification_type: 6
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
device_id:
  description: 要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
entity_id:
  description: 要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
notification_type:
  description: Z-Wave 规范中定义的通知类型编号。
  required: true
  type: integer
notification_event:
  description: Z-Wave 规范中定义的通知事件编号。
  required: false
  type: integer
{% endoptions_yaml %}

## 相关知识

- 您必须至少指向一个实体、设备或区域。
- 设备必须支持 Notification Command Class。

{% include actions/stuck.md %}

{% include actions/related.md %}
