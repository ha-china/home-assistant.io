---
title: 吸尘器已停靠
condition: vacuum.is_docked
domain: vacuum
description: "当吸尘器已停靠时通过。"
---

当目标吸尘器中的一个或多个位于其停靠座或充电底座上时，**吸尘器已停靠**条件通过。

当您希望仅在机器人已安全停放时才继续执行时，可以使用此条件，例如在关闭充电器附近的灯之前、开始维护之前，或发送清洁周期已完成的提醒时。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **吸尘器已停靠**。
5. 在 **目标** 下，选择吸尘器实体（entity）、区域、楼层或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入吸尘器必须保持停靠多长时间条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个吸尘器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标吸尘器已停靠即通过，或选择 **全部** 表示仅当所有目标吸尘器都已停靠时才通过。
  required: true
For at least:
  description: 吸尘器必须保持停靠的时间，条件才会通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件称为 `vacuum.is_docked`。基本示例如下：

{% example %}
condition: |
  condition: vacuum.is_docked
  target:
    entity_id: vacuum.laundry_room
  options:
    behavior: any
{% endexample %}

当 `vacuum.laundry_room` 已停靠时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个吸尘器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    吸尘器必须保持停靠的时间，条件才会通过。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="vacuums" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：停靠后关闭洗衣房灯

在就寝时间，此自动化会检查吸尘器是否已停靠。如果是，则充电站附近的灯会关闭。

- **触发器**：时间：23:00
- **条件**：吸尘器已停靠
- **目标**：洗衣房吸尘器
- **动作**：关闭灯

{% details "YAML example for turning off a light once the vacuum is docked" %}

{% example %}
automation: |
  alias: "Docked vacuum light off"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: vacuum.is_docked
      target:
        entity_id: vacuum.laundry_room
      options:
        behavior: any
  actions:
    - action: light.turn_off
      target:
        entity_id: light.laundry_room
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
