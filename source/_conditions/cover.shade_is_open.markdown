---
title: "遮阳帘已打开"
condition: cover.shade_is_open
domain: cover
description: "测试一个或多个遮阳帘是否处于打开状态。"
related_conditions:
  - cover.shade_is_closed
---

当目标中的一个或多个遮阳帘当前处于打开状态时，**遮阳帘已打开**条件通过。当自动化只有在执行时遮阳帘仍处于打开状态才应继续时，可以使用此条件。

此条件适用于提醒、灯光检查以及依赖遮阳帘是否打开的日常流程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **遮阳帘已打开**。
5. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择遮阳帘所在的区域，例如客厅或卧室。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过条件** 下（参见[多目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入遮阳帘必须保持打开多长时间后条件才会通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
条件通过条件:
  description: 当目标为多个遮阳帘时，控制结果的组合方式。选择 **任意** 表示只要至少有一个目标遮阳帘处于打开状态即通过，选择 **全部** 表示仅当所有目标遮阳帘都处于打开状态时才通过。默认为 **任意**。
  required: false
至少持续:
  description: 遮阳帘必须保持打开多长时间后条件才会通过。默认为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件称为 `cover.shade_is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: cover.shade_is_open
  target:
    entity_id: cover.bedroom_shade
{% endexample %}

当 `cover.bedroom_shade` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个遮阳帘时，控制结果的组合方式。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    遮阳帘必须保持打开多长时间后条件才会通过。接受诸如
    `00:05:00`（五分钟）的时长。有关所有可接受的格式，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized shade" example="cover.bedroom_shade" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有遮阳帘设备类别的 cover 实体。
{% include conditions/unavailable_targets.md entities="shades" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日落时如果遮阳帘仍处于打开状态则将其关闭

在日落时，此自动化检查遮阳帘是否仍处于打开状态。如果是，Home Assistant 会将其关闭以过夜。

- **触发器**：日落
- **条件**：遮阳帘已打开
  - **目标**：卧室遮阳帘
- **动作**：关闭窗帘

{% details "在日落时关闭遮阳帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close the shade at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: cover.shade_is_open
      target:
        entity_id: cover.bedroom_shade
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_shade
{% endexample %}

{% enddetails %}

### 自动化：离家时如果遮阳帘仍处于打开状态则通知你

当你离家时，此自动化检查遮阳帘是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便你将其关闭。

- **触发器**：离开区域
  - **目标**：Morgan
  - **区域**：家
- **条件**：遮阳帘已打开
  - **目标**：卧室遮阳帘
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "离家时检查遮阳帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn me if the shade is open when I leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.morgan
      options:
        zone: zone.home
  conditions:
    - condition: cover.shade_is_open
      target:
        entity_id: cover.bedroom_shade
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Cover still open"
        message: >
          The shade is still open while you are leaving.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
