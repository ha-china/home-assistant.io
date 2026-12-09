---
title: "获取设备模式能力"
action: sensibo.get_device_capabilities
domain: sensibo
response: required
description: "返回 Sensibo 气候设备在所选 HVAC 模式下支持的设置。"
related_actions:
  - sensibo.full_state
  - sensibo.enable_climate_react
---

使用此动作可以了解 Sensibo 气候设备在特定 HVAC 模式下支持哪些设置。[设置完整状态](/home-assistant/actions/sensibo.full_state/)和[启用 Climate React](/home-assistant/actions/sensibo.enable_climate_react/)动作都要求其取值与 Sensibo API 允许的值完全一致，并且这些值区分大小写。请先运行此动作以获取有效选项列表，然后将所需的选项复制到其他动作、自动化或脚本中。

此动作以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回结果，并且不会对设备进行任何更改。

{% include actions/ui_header.md %}

要从自动化或脚本中获取设备能力：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择该 Sensibo 气候设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择**获取设备模式能力**。
7. 选择您想要获取能力的 **HVAC 模式**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
HVAC mode:
  description: 要获取其能力的 HVAC 模式。可选择制冷、制热、除湿、送风或自动。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sensibo.get_device_capabilities`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.get_device_capabilities
  target:
    entity_id: climate.living_room
  data:
    hvac_mode: cool
  response_variable: capabilities
{% endexample %}

这会将制冷模式支持的设置存储在名为 `capabilities` 的变量中。

### YAML 中的选项

{% options_yaml %}
hvac_mode:
  description: 要获取其能力的 HVAC 模式。可选择制冷、制热、除湿、送风或自动。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 响应数据

{% include actions/response.md %}

此动作返回所选 HVAC 模式下设备支持的设置的映射，以及每个设置的允许取值。根据设备的不同，这可能包括风扇档位、摆动模式、水平摆动模式、目标温度和灯光选项等设置。这些值区分大小写，因此请完全按照返回的内容进行复制。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
