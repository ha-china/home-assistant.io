---
title: "窗帘已打开"
condition: cover.curtain_is_open
domain: cover
description: "测试一个或多个窗帘是否已打开。"
related_conditions:
  - cover.curtain_is_closed
---

当目标窗帘中有一个或多个当前处于打开状态时，**窗帘已打开**条件通过。当自动化（automation）只有在运行时窗帘仍处于打开状态才应继续执行时，可以使用此条件。

此条件适用于提醒、灯光检查，以及依赖窗帘是否打开的日常流程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **窗帘已打开**。
5. 选择要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择窗帘所在的区域，例如客厅或卧室。你也可以选择楼层、设备、特定实体（entity）或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入窗帘必须保持打开多长时间后条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个窗帘时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标窗帘打开即通过，或选择 **全部** 表示只有所有目标窗帘都打开才通过。默认为 **任意**。
  required: false
For at least:
  description: 窗帘必须保持打开多长时间后条件才通过。默认为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `cover.curtain_is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: cover.curtain_is_open
  target:
    entity_id: cover.living_room_curtain
{% endexample %}

当 `cover.living_room_curtain` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗帘时，控制结果的组合方式。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    窗帘必须保持打开多长时间后条件才通过。接受时长格式，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized curtain" example="cover.living_room_curtain" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是具有窗帘设备类别（device class）的 cover 实体。
{% include conditions/unavailable_targets.md entities="curtains" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日落时如果窗帘仍打开则关闭窗帘

在日落时，此自动化会检查窗帘是否仍处于打开状态。如果是，Home Assistant 会为夜间将其关闭。

- **触发器**：日落
- **条件**：窗帘已打开
  - **目标**：客厅窗帘
- **动作**：关闭 cover

{% details "日落时关闭窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close the curtain at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: cover.curtain_is_open
      target:
        entity_id: cover.living_room_curtain
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_curtain
{% endexample %}

{% enddetails %}

### 自动化：离开家时如果窗帘仍打开则通知你

当你离开家时，此自动化会检查窗帘是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便你将其关闭。

- **触发器**：离开地理区域（zone）
  - **目标**：Morgan
  - **地理区域**：Home
- **条件**：窗帘已打开
  - **目标**：客厅窗帘
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "离开家时检查窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn me if the curtain is open when I leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.morgan
      options:
        zone: zone.home
  conditions:
    - condition: cover.curtain_is_open
      target:
        entity_id: cover.living_room_curtain
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Cover still open"
        message: >
          The curtain is still open while you are leaving.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
