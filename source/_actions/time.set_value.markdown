---
title: "设置时间"
action: time.set_value
domain: time
description: "设置时间实体的值。"
---

使用此操作将时间实体设置为特定时间，例如唤醒时间、浇水计划，或您在 Home Assistant 中跟踪的任何其他时间。

{% include actions/ui_header.md %}

要从自动化或脚本中设置时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的时间实体。
6. 从该目标显示的操作中，选择 **Set time**。
7. 设置您要应用的 **Time**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Time:
  description: 要在实体上设置的时间，格式为 `HH:MM:SS`。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `time.set_value`。一个基本示例如下：

{% example %}
action: |
  action: time.set_value
  target:
    entity_id: time.wake_up
  data:
    time: "07:15:00"
{% endexample %}

这会将 `time.wake_up` 设置为 07:15。

### YAML 中的选项

{% options_yaml %}
time:
  description: 要在实体上设置的时间，格式为 `HH:MM:SS`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于时间实体。
- 请以 24 小时制 `HH:MM:SS` 格式提供时间，例如 `07:15:00`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在日落时设置浇水时间

每天傍晚更新一个时间实体，例如用于安排次日早晨的浇水。

- **触发器**：日落
- **动作**：设置时间
  - **目标**：花园浇水时间
  - **时间**：您选择的任意时间

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Set the next watering time"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: time.set_value
        target:
          entity_id: time.garden_watering
        data:
          time: "07:00:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
