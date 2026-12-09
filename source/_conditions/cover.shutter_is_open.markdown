---
title: "百叶窗已打开"
condition: cover.shutter_is_open
domain: cover
description: "测试一个或多个百叶窗是否已打开。"
related_conditions:
  - cover.shutter_is_closed
---

当目标的一个或多个百叶窗当前处于打开状态时，**百叶窗已打开**条件通过。当自动化仅在百叶窗于自动化运行时仍处于打开状态才应继续时，请使用此条件。

此条件适用于提醒、照明检查以及依赖百叶窗是否打开的例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **百叶窗已打开**。
5. 选择你要检查的内容。在 **按目标**（参见[目标](#targets)）下，选择百叶窗所在的区域，例如客厅或卧室。你也可以选择楼层、设备、特定实体或标签。
6. 在 **通过条件**（参见[行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前百叶窗必须保持打开状态的时长。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
通过条件:
  description: 当目标为多个百叶窗时，控制结果如何合并。选择 **任意** 表示只要至少一个目标百叶窗打开就通过，选择 **全部** 表示仅当所有目标百叶窗都打开时才通过。默认值为 **任意**。
  required: false
至少持续:
  description: 条件通过前，百叶窗必须保持打开状态的时长。默认值为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `cover.shutter_is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: cover.shutter_is_open
  target:
    entity_id: cover.kitchen_shutter
{% endexample %}

当 `cover.kitchen_shutter` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个百叶窗时，控制结果如何合并。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前，百叶窗必须保持打开状态的时长。接受类似
    `00:05:00` 的持续时间，表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized shutter" example="cover.kitchen_shutter" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有百叶窗设备类别的 cover 实体。
{% include conditions/unavailable_targets.md entities="shutters" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果百叶窗在日落时仍打开，则将其关闭

在日落时，此自动化会检查百叶窗是否仍处于打开状态。如果是，Home Assistant 会为夜间将其关闭。

- **触发器**：日落
- **条件**：百叶窗已打开
  - **目标**：厨房百叶窗
- **动作**：关闭 cover

{% details "YAML example for closing the shutter at sunset" %}

{% example %}
automation: |
  alias: "Close the shutter at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: cover.shutter_is_open
      target:
        entity_id: cover.kitchen_shutter
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.kitchen_shutter
{% endexample %}

{% enddetails %}

### 自动化：当你离家时，如果百叶窗仍打开，则通知你

当你离家时，此自动化会检查百叶窗是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便你将其关闭。

- **触发器**：离开地理位置区域
  - **目标**：Morgan
  - **地理位置区域**：家
- **条件**：百叶窗已打开
  - **目标**：厨房百叶窗
- **动作**：发送通知消息
  - **目标**：我的设备 (`notify.my_device`)

{% details "YAML example for checking the shutter when you leave home" %}

{% example %}
automation: |
  alias: "Warn me if the shutter is open when I leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.morgan
      options:
        zone: zone.home
  conditions:
    - condition: cover.shutter_is_open
      target:
        entity_id: cover.kitchen_shutter
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Cover still open"
        message: >
          The shutter is still open while you are leaving.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
