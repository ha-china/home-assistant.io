---
title: "百叶窗已打开"
trigger: cover.shutter_opened
domain: cover
description: "当一个或多个百叶窗打开时触发。"
related_triggers:
  - cover.shutter_closed
---

当目标百叶窗变为打开状态时，**百叶窗已打开**触发器（trigger）就会触发。当你希望 Home Assistant 在百叶窗一打开就做出反应时，可以使用它。

此触发器适用于照明、通知，以及任何应在百叶窗打开后立即运行的日常任务。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**百叶窗已打开**。
5. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择百叶窗所在的区域（area），例如客厅或卧室。你也可以选择楼层、设备、特定实体（entity）或标签（label）。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入百叶窗必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个百叶窗时，控制触发器何时触发。选择**每个**表示任一目标百叶窗打开时都触发，**第一个**表示仅在第一个目标百叶窗打开时触发，**全部**表示仅在所有目标百叶窗都打开后触发。默认值为**每个**。
  required: false
For at least:
  description: 百叶窗必须保持打开多长时间后触发器才会触发。默认值为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `cover.shutter_opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: cover.shutter_opened
  target:
    entity_id: cover.kitchen_shutter
{% endexample %}

当 `cover.kitchen_shutter` 变为打开状态时，此配置会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个百叶窗时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    百叶窗必须保持打开多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized shutter" example="cover.kitchen_shutter" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用设备类别为百叶窗的卷帘（cover）实体。
- 如果百叶窗从**不可用**或**未知**状态恢复，该恢复不算作打开。
- **至少持续**选项只有在百叶窗在你设置的整个时间段内保持打开时，才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日出后百叶窗打开时关闭附近的灯

当日光足以照亮房间时，此自动化会在百叶窗打开后立即关闭附近的灯。

- **触发器**：百叶窗已打开
  - **目标**：厨房百叶窗
- **动作**：关闭灯
  - **目标**：厨房吸顶灯

{% details "百叶窗打开时关闭附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the nearby light when the shutter opens"
  triggers:
    - trigger: cover.shutter_opened
      target:
        entity_id: cover.kitchen_shutter
  conditions:
    - condition: sun
      after: sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.kitchen_ceiling
{% endexample %}

{% enddetails %}

### 自动化：你不在家时百叶窗打开则通知你

如果百叶窗在无人在家时发生变化，此自动化会发送通知，以便你确认这是否在预期之内。

- **触发器**：百叶窗已打开
  - **目标**：厨房百叶窗
  - **至少持续**：00:00:10
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "百叶窗打开时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me if the shutter opens while I am away"
  triggers:
    - trigger: cover.shutter_opened
      target:
        entity_id: cover.kitchen_shutter
      options:
        for: "00:00:10"
  conditions:
    - condition: state
      entity_id: person.morgan
      state: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Shutter changed"
        message: >
          The shutter opened while nobody was home.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
