---
title: "百叶窗已打开"
condition: cover.blind_is_open
domain: cover
description: "测试一个或多个百叶窗是否已打开。"
related_conditions:
  - cover.blind_is_closed
---

当目标的一个或多个百叶窗当前已打开时，**百叶窗已打开** 条件通过。当自动化仅在自动化运行的那一刻百叶窗仍处于打开状态才应继续时，请使用此条件。

此条件适用于提醒、照明检查以及取决于百叶窗是否打开的例行程序。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **百叶窗已打开**。
5. 选择要检查的内容。在 **按目标** 下（请参阅[目标](#targets)），选择百叶窗所在的区域，例如客厅或卧室。您也可以选择楼层、设备、特定实体或标签。
6. 在 **条件满足如果** 下（请参阅[多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入百叶窗在条件通过前必须保持打开的时间。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个百叶窗时，控制结果如何组合。选择 **任意** 可在至少一个目标百叶窗已打开时通过，或选择 **全部** 仅在所有目标百叶窗都已打开时通过。默认值为 **任意**。
  required: false
For at least:
  description: 百叶窗在条件通过前必须保持打开的时间。默认值为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `cover.blind_is_open`。基本示例如下所示：

{% example %}
condition: |
  condition: cover.blind_is_open
  target:
    entity_id: cover.office_blind
{% endexample %}

当 `cover.office_blind` 当前已打开时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个百叶窗时，控制结果如何组合。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    百叶窗在条件通过前必须保持打开的时间。接受诸如
    `00:05:00` 表示五分钟的持续时间。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized blind" example="cover.office_blind" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是设备类别为 blind 的 cover 实体。
{% include conditions/unavailable_targets.md entities="blinds" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果日落时百叶窗仍打开，则将其关闭

在日落时，此自动化会检查百叶窗是否仍处于打开状态。如果是，Home Assistant 会将其关闭过夜。

- **触发器**：日落
- **条件**：百叶窗已打开
  - **目标**：办公室百叶窗
- **动作**：关闭 cover

{% details "日落时关闭百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close the blind at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: cover.blind_is_open
      target:
        entity_id: cover.office_blind
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.office_blind
{% endexample %}

{% enddetails %}

### 自动化：离家时如果百叶窗仍打开则通知你

当您离家时，此自动化会检查百叶窗是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便您将其关闭。

- **触发器**：离开区域
  - **目标**：Morgan
  - **Zone**：家
- **条件**：百叶窗已打开
  - **目标**：办公室百叶窗
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "离家时检查百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn me if the blind is open when I leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.morgan
      options:
        zone: zone.home
  conditions:
    - condition: cover.blind_is_open
      target:
        entity_id: cover.office_blind
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Cover still open"
        message: >
          The blind is still open while you are leaving.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
