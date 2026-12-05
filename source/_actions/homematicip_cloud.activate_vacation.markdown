---
title: "激活度假模式"
action: homematicip_cloud.activate_vacation
domain: homematicip_cloud
description: "激活度假模式，直到指定时间。"
related_actions:
  - homematicip_cloud.deactivate_vacation
  - homematicip_cloud.activate_eco_mode_with_period
  - homematicip_cloud.deactivate_eco_mode
---

**HomematicIP Cloud: 激活度假模式** 动作会在你的 Homematic IP 接入点上开启度假模式，直到你选择的日期和时间，期间保持目标温度。到达该时间后，度假模式会自动关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中激活度假模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 激活度假模式**。
6. 设置 **结束时间** 和要保持的 **温度**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Endtime:
  description: "度假模式应自动禁用的时间，格式为 `YYYY-MM-DD HH:MM`。"
  required: true
Temperature:
  description: 度假模式期间要保持的设定温度。
  required: true
Access point ID:
  description: Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个接入点，可以省略此项。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `homematicip_cloud.activate_vacation`。一个基本示例如下：

{% example %}
action: |
  action: homematicip_cloud.activate_vacation
  data:
    endtime: "2019-09-17 18:00"
    temperature: 18.5
{% endexample %}

这会将度假模式激活到指定时间，并保持 18.5 度。

### YAML 中的选项

{% options_yaml %}
endtime:
  description: >
    度假模式应自动禁用的时间，格式为
    `YYYY-MM-DD HH:MM`。
  required: true
  type: string
temperature:
  description: >
    度假模式期间要保持的设定温度。
  required: true
  type: float
accesspoint_id:
  description: >
    Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个
    接入点，可以省略此项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
