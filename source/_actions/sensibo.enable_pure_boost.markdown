---
title: "启用 Pure Boost"
action: sensibo.enable_pure_boost
domain: sensibo
description: "在 Sensibo Pure 空气净化器上启用并配置 Pure Boost。"
related_actions:
  - sensibo.enable_climate_react
---

使用此动作在 Sensibo Pure 空气净化器上启用并配置 Pure Boost。Pure Boost 会根据您开启的集成（integration）自动管理净化器，例如人体感应或空气质量。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中启用 Pure Boost：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择 **启用 Pure Boost**。
7. 设置您想要的集成以及灵敏度。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
AC integration:
  description: 将 Pure Boost 与空调关联。
Geo integration:
  description: 将 Pure Boost 与人体感应关联。
Indoor air quality:
  description: 将 Pure Boost 与室内空气质量关联。
Outdoor air quality:
  description: 将 Pure Boost 与室外空气质量关联。
Sensitivity:
  description: Pure Boost 的灵敏度，可选择普通或敏感。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sensibo.enable_pure_boost`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.enable_pure_boost
  target:
    entity_id: climate.living_room
  data:
    ac_integration: true
    geo_integration: false
    indoor_integration: true
    outdoor_integration: false
    sensitivity: normal
{% endexample %}

### YAML 中的选项

{% options_yaml %}
ac_integration:
  description: 将 Pure Boost 与空调关联。
  required: true
  type: boolean
  default: false
geo_integration:
  description: 将 Pure Boost 与人体感应关联。
  required: true
  type: boolean
  default: false
indoor_integration:
  description: 将 Pure Boost 与室内空气质量关联。
  required: true
  type: boolean
  default: false
outdoor_integration:
  description: 将 Pure Boost 与室外空气质量关联。
  required: true
  type: boolean
  default: false
sensitivity:
  description: Pure Boost 的灵敏度。可选择 normal 或 sensitive。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 在首次使用 AC 集成和 Geo 集成之前，需要先在 Sensibo 应用中进行设置。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
