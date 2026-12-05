---
title: "设置定时器"
action: renson.set_timer_level
domain: renson
description: "让 Renson 新风设备在选定档位上运行一段设定的时间。"
related_actions:
  - renson.set_breeze
  - renson.set_pollution_settings
---

**Renson: 设置定时器** 动作会让您的 Renson 新风设备在选定的通风档位上运行设定的分钟数。定时器结束后，设备将恢复其正常程序。

当您希望某个自动化在一段时间内加强通风时，例如淋浴后或做饭时，此功能非常有用。

{% include actions/targets.md domain="fan" %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置定时器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择 Renson 新风设备。
6. 在该目标显示的动作中，在 **Renson** 下，选择 **设置定时器**。
7. 选择 **档位** 并输入以分钟为单位的 **时间**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Level:
  description: "定时器激活期间运行的通风档位。可选：Level 1、Level 2、Level 3、Level 4、Holiday 或 Breeze。"
  required: true
Time:
  description: 以选定档位运行的分钟数，介于 0 到 1440 之间。设置为 0 可禁用定时器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renson.set_timer_level`。一个基本示例如下：

{% example %}
action: |
  action: renson.set_timer_level
  target:
    entity_id: fan.ventilation
  data:
    timer_level: level3
    minutes: 30
{% endexample %}

这会让新风设备以 3 档运行 30 分钟。

### YAML 中的选项

{% options_yaml %}
timer_level:
  description: >
    定时器激活期间运行的通风档位。可选 `level1`、
    `level2`、`level3`、`level4`、`holiday` 或 `breeze`。
  required: true
  type: string
minutes:
  description: >
    以选定档位运行的分钟数，介于 0 到 1440 之间。
    设置为 0 可禁用定时器。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：淋浴后加强通风

此自动化会在浴室湿度超过 70% 时，让新风设备以最高档位运行 30 分钟。

- **触发器**：数值状态超过阈值
  - **实体**：浴室湿度
  - **高于**：`70`
- **动作**：Renson: 设置定时器
  - **目标**：新风设备
  - **档位**：`level4`
  - **时间**：`30`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Boost ventilation after a shower"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.bathroom_humidity
      above: 70
  actions:
    - action: renson.set_timer_level
      target:
        entity_id: fan.ventilation
      data:
        timer_level: level4
        minutes: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
