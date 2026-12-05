---
title: "设置浇水时间"
action: wilight.set_watering_time
domain: wilight
description: "设置 WiLight 浇水开关保持开启的时长。"
---

使用此动作设置 WiLight 灌溉浇水开关保持开启的时长。

{% include actions/ui_header.md %}

要在自动化或脚本中设置浇水时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 WiLight 浇水开关。
6. 在该目标显示的动作中，在 **WiLight** 下，选择 **设置浇水时间**。
7. 输入浇水时长。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 浇水时长（以秒为单位）。取值必须在 1 到 1800 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `wilight.set_watering_time`。一个基本示例如下：

{% example %}
action: |
  action: wilight.set_watering_time
  target:
    entity_id: switch.irrigation_watering
  data:
    watering_time: 30
{% endexample %}

这会将 `switch.irrigation_watering` 的浇水时间设置为 30 秒。

### YAML 中的选项

{% options_yaml %}
watering_time:
  description: 浇水时长（以秒为单位）。取值必须在 1 到 1800 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

## 了解更多

此动作适用于 WiLight 浇水开关实体。浇水开关还支持标准开关动作，例如打开和关闭。

{% include actions/stuck.md %}

{% include actions/related.md %}
