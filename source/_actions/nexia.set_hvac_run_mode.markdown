---
title: "设置 HVAC 运行模式"
action: nexia.set_hvac_run_mode
domain: nexia
description: "设置 Nexia 温控器的运行模式和 HVAC 模式。"
related_actions:
  - nexia.set_aircleaner_mode
  - nexia.set_humidify_setpoint
  - nexia.set_dehumidify_setpoint
---

使用此动作在 Nexia、American Standard 或 Trane 温控器上设置运行模式、HVAC 模式，或两者同时设置。运行模式控制温控器是遵循其日程计划还是保持当前设置。HVAC 模式控制其制热、制冷，或两者兼有。

{% include actions/ui_header.md %}
要从自动化或脚本中设置运行模式、HVAC 模式，或两者同时设置：
1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要控制的温控器。
6. 在该目标显示的动作中，在 **Nexia/American Standard/Trane** 下，选择 **Set HVAC run mode**。
7. 设置 **Run mode**、**HVAC mode**，或两者同时设置。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Run mode:
  description: "温控器如何遵循其日程计划：`permanent_hold` 表示保持当前设置，`run_schedule` 表示遵循日程计划。"
  required: false
HVAC mode:
  description: "要设置的 HVAC 模式：`auto`、`cool` 或 `heat`。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `nexia.set_hvac_run_mode`。一个基本示例如下：

{% example %}
action: |
  action: nexia.set_hvac_run_mode
  target:
    entity_id: climate.downstairs
  data:
    run_mode: permanent_hold
    hvac_mode: cool
{% endexample %}

这会将 `climate.downstairs` 保持为制冷模式。

### YAML 中的选项

{% options_yaml %}
run_mode:
  description: "温控器如何遵循其日程计划：`permanent_hold` 表示保持当前设置，`run_schedule` 表示遵循日程计划。"
  required: false
  type: string
hvac_mode:
  description: "要设置的 HVAC 模式：`auto`、`cool` 或 `heat`。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 两个选项都是可选的，但您必须至少提供 **Run mode** 或 **HVAC mode** 中的一个。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
