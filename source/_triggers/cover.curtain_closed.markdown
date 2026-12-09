---
title: "窗帘已关闭"
trigger: cover.curtain_closed
domain: cover
description: "在一个或多个窗帘关闭时触发。"
related_triggers:
  - cover.curtain_opened
---

当目标窗帘变为关闭状态时，**窗帘已关闭**触发器就会触发。当你希望 Home Assistant 在窗帘关闭时立即做出反应时，可以使用它。

此触发器适用于照明、通知，以及需要在窗帘关闭后立即运行的日常任务。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**窗帘已关闭**。
5. 选择你要监控的对象。在**按目标**下（参见[目标](#targets)），选择窗帘所在的区域，例如客厅或卧室。你也可以选择楼层、设备、特定实体或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入窗帘必须保持关闭多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个窗帘时，控制触发器何时触发。选择**每个**，则任一目标窗帘关闭时都会触发；选择**第一个**，则仅在第一个目标窗帘关闭时触发；选择**全部**，则仅在所有目标窗帘都关闭后触发。默认为**每个**。
  required: false
For at least:
  description: 窗帘必须保持关闭多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `cover.curtain_closed`。基本示例如下：

{% example %}
trigger: |
  trigger: cover.curtain_closed
  target:
    entity_id: cover.living_room_curtain
{% endexample %}

当 `cover.living_room_curtain` 变为关闭状态时，此触发器就会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗帘时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    窗帘必须保持关闭多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized curtain" example="cover.living_room_curtain" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用窗帘设备类别的遮罩（cover）实体。
- 如果窗帘从**不可用**或**未知**状态恢复，该恢复不算作关闭。
- **至少持续**选项仅在窗帘在你设置的整个时间段内保持关闭时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日落后窗帘关闭时打开附近的灯

当天黑后窗帘关闭时，此自动化会打开附近的灯，以保持该区域易于使用。

- **触发器**：窗帘已关闭
  - **目标**：客厅窗帘
- **动作**：打开灯
  - **目标**：客厅灯

{% details "窗帘关闭时打开附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the nearby light when the curtain closes"
  triggers:
    - trigger: cover.curtain_closed
      target:
        entity_id: cover.living_room_curtain
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

### 自动化：你外出时窗帘关闭则通知你

如果家中无人时窗帘状态发生变化，此自动化会发送通知，以便你确认这是否符合预期。

- **触发器**：窗帘已关闭
  - **目标**：客厅窗帘
  - **至少持续**：00:00:10
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "窗帘关闭时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me if the curtain closes while I am away"
  triggers:
    - trigger: cover.curtain_closed
      target:
        entity_id: cover.living_room_curtain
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
        title: "Curtain changed"
        message: >
          The curtain closed while nobody was home.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
