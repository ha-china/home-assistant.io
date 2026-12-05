---
title: "设置加湿设定点"
action: nexia.set_humidify_setpoint
domain: nexia
description: "设置 Nexia 温控器上的加湿设定点。"
related_actions:
  - nexia.set_dehumidify_setpoint
  - nexia.set_aircleaner_mode
  - nexia.set_hvac_run_mode
---

使用此动作可在 Nexia、American Standard 或 Trane 温控器上设置加湿设定点。此设置会影响同一温控器上的所有区域。

{% include actions/ui_header.md %}

要在自动化或脚本中设置加湿设定点：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的温控器。
6. 在该目标显示的动作中，在 **Nexia/American Standard/Trane** 下，选择 **Set humidify setpoint**。
7. 设置 **Humidity**（湿度）级别。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Humidity:
  description: 加湿设定点，以百分比表示，介于 10 到 45 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nexia.set_humidify_setpoint`。一个基本示例如下：

{% example %}
action: |
  action: nexia.set_humidify_setpoint
  target:
    entity_id: climate.downstairs
  data:
    humidity: 35
{% endexample %}

这会将 `climate.downstairs` 的加湿设定点设置为 35%。

### YAML 中的选项

{% options_yaml %}
humidity:
  description: 加湿设定点，以百分比表示，介于 10 到 45 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 此设置会影响同一温控器上的所有区域。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
