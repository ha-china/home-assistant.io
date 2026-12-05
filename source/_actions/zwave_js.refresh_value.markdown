---
title: "刷新值"
action: zwave_js.refresh_value
domain: zwave_js
description: "强制刷新 Z-Wave 实体的值。"
---

使用此动作强制刷新一个或多个 Z-Wave 实体的值。当您怀疑某个实体的状态已过时，并希望 Home Assistant 向设备询问其当前值时，此动作非常实用。

此动作会在您的 Z-Wave 网络上产生额外的通信流量，因此请谨慎使用。电池供电设备的更新可能需要一些时间才能到达，因为设备只会在下次唤醒时才响应。

{% include actions/ui_header.md %}

要在自动化或脚本中刷新值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **Z-Wave: Refresh values**。
6. 选择要刷新的 Z-Wave 实体。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Entities:
  description: 要刷新的一个或多个实体。
Refresh all values:
  description: 开启时，刷新所有被监视的值。关闭时，仅刷新主要值。默认为关闭。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.refresh_value`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.refresh_value
  target:
    entity_id: sensor.family_room_motion
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要刷新的实体 ID 或实体 ID 列表。
  required: true
  type: [string, list]
refresh_all_values:
  description: 为 true 时，刷新所有被监视的值。为 false 时，仅刷新主要值。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- 此动作会产生额外的 Z-Wave 通信流量。请谨慎使用，而不要在频繁的计划中调用。

{% include actions/stuck.md %}

{% include actions/related.md %}
