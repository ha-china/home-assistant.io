---
title: "设置空气净化器模式"
action: nexia.set_aircleaner_mode
domain: nexia
description: "设置 Nexia 温控器上的空气净化器模式。"
related_actions:
  - nexia.set_humidify_setpoint
  - nexia.set_dehumidify_setpoint
  - nexia.set_hvac_run_mode
---

使用此动作在 Nexia、American Standard 或 Trane 温控器上设置空气净化器模式。此设置会影响同一温控器上的所有区域。

{% include actions/ui_header.md %}

要从自动化或脚本中设置空气净化器模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要控制的温控器。
6. 在该目标显示的动作中，在 **Nexia/American Standard/Trane** 下，选择 **Set air cleaner mode**。
7. 设置 **Air cleaner mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Air cleaner mode:
  description: "要设置的空气净化器模式：`auto`、`quick` 或 `allergy`。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nexia.set_aircleaner_mode`。一个基本示例如下：

{% example %}
action: |
  action: nexia.set_aircleaner_mode
  target:
    entity_id: climate.downstairs
  data:
    aircleaner_mode: allergy
{% endexample %}

这会将 `climate.downstairs` 的空气净化器模式设置为 allergy。

### YAML 中的选项

{% options_yaml %}
aircleaner_mode:
  description: "要设置的空气净化器模式：`auto`、`quick` 或 `allergy`。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 此设置会影响同一温控器上的所有区域。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
