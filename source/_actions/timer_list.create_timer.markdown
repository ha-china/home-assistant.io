---
title: "创建计时器"
action: timer_list.create_timer
domain: timer_list
description: "创建一个计时器并立即启动。"
response: optional
---

使用此动作在计时器列表上启动一个新的倒计时。你可以为计时器命名，并保留其 ID 以便后续动作使用。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择计时器列表。
6. 在该目标显示的动作中，选择 **Create timer**。
7. 设置 **Duration**，以及可选的 **Name**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Duration:
  description: 新计时器应运行多长时间。
  required: true
Name:
  description: 计时器的可选名称。默认不设置名称。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.create_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。

{% example %}
action: |
  action: timer_list.create_timer
  target:
    entity_id: timer_list.kitchen
  data:
    duration: "00:05:00"
    name: "Tea"
  response_variable: new_timer
{% endexample %}

### YAML 中的选项

{% options_yaml %}
duration:
  description: 新计时器应运行多长时间。有关可接受的格式，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: true
  type: [string, integer, map]
name:
  description: 计时器的可选名称。默认不设置名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 动作响应数据

{% include actions/response.md %}

响应是一个以目标实体 ID 为键的映射。每个条目包含 `timer_id`，即新创建的计时器的 ID。

## 其他须知

- 计时器会立即启动。它不需要单独的启动动作。
- 可用的动作取决于提供计时器列表的集成。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。

### 自动化：水壶停止时启动泡茶计时器

当水壶关闭时，启动一个名为 Tea 的三分钟计时器。这需要一个提供开关的水壶集成。

- **触发器**：状态从 `on` 变为 `off`
  - **目标**：水壶（`switch.kettle`）
- **动作**：Create timer
  - **目标**：厨房计时器（`timer_list.kitchen`）
  - **Duration**：三分钟
  - **Name**：Tea

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Start a tea timer when the kettle stops"
  triggers:
    - trigger: state
      entity_id: switch.kettle
      from: "on"
      to: "off"
  actions:
    - action: timer_list.create_timer
      target:
        entity_id: timer_list.kitchen
      data:
        duration: "00:03:00"
        name: "Tea"
{% endexample %}

{% enddetails %}

### 自动化：安排拉伸休息时间

在 15:00，在你的办公室计时器列表上启动一个名为 Stretching 的五分钟计时器。

- **触发器**：时间，15:00
- **动作**：Create timer
  - **目标**：办公室计时器（`timer_list.office`）
  - **Duration**：五分钟
  - **Name**：Stretching

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Start a stretching timer"
  triggers:
    - trigger: time
      at: "15:00:00"
  actions:
    - action: timer_list.create_timer
      target:
        entity_id: timer_list.office
      data:
        duration: "00:05:00"
        name: "Stretching"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
