---
title: "启动区域"
action: yardian.start_irrigation
domain: yardian
description: "在设定的分钟数内启动某个区域的灌溉。"
---

使用此动作在设定的分钟数内启动 Yardian 区域的浇水。目标是一个 Yardian 区域开关，时长决定该区域保持开启的时间。

{% include actions/ui_header.md %}

要从自动化或脚本中启动灌溉：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要浇水的 Yardian 区域开关。
6. 在该目标显示的动作中，在 **Yardian** 下，选择 **Start zone**。
7. 输入以分钟为单位的 **Duration**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Duration:
  description: 区域保持开启的分钟数。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yardian.start_irrigation`。一个基本示例如下：

{% example %}
action: |
  action: yardian.start_irrigation
  target:
    entity_id: switch.front_lawn
  data:
    duration: 10
{% endexample %}

这将为 `switch.front_lawn` 区域浇水 10 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: 区域保持开启的分钟数，介于 1 到 1440 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：清晨给草坪浇水

此自动化每天清晨日出前（此时蒸发量较低）为您的草坪浇水 10 分钟。

- **触发器**：时间
  - **时间**：`05:30`
- **动作**：Yardian: Start zone
  - **目标**：前院草坪区域开关
  - **时长**：`10` 分钟

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Morning lawn watering"
  triggers:
    - trigger: time
      at: "05:30:00"
  actions:
    - action: yardian.start_irrigation
      target:
        entity_id: switch.front_lawn
      data:
        duration: 10
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
