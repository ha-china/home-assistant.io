---
title: "启用定时器"
action: sensibo.enable_timer
domain: sensibo
description: "启动 Sensibo 定时器，在设定的分钟数后打开或关闭 HVAC 设备。"
related_actions:
  - sensibo.assume_state
---

使用此操作启动 Sensibo 定时器，它会在您设定的分钟数后打开或关闭 HVAC 设备。例如，您可以让设备在您到家一段时间后自动关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中启用定时器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的操作中，在 **Sensibo** 下，选择 **Enable timer**。
7. 设置定时器的 **Minutes**（分钟数）。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Minutes:
  description: 设备打开或关闭前的分钟数。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `sensibo.enable_timer`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.enable_timer
  target:
    entity_id: climate.living_room
  data:
    minutes: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
minutes:
  description: 设备打开或关闭前的分钟数。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时启动 30 分钟定时器

当您到家时，启动 30 分钟的 Sensibo 定时器。

- **触发器**：进入地理位置区域（zone）
  - **目标**：我
  - **地理位置区域**：Home
- **动作**：Sensibo: Enable timer
  - **目标**：客厅

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Example timer"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: sensibo.enable_timer
      target:
        entity_id: climate.hvac_device
      data:
        minutes: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
