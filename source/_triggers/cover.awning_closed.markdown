---
title: "遮阳篷已关闭"
trigger: cover.awning_closed
domain: cover
description: "在一个或多个遮阳篷关闭时触发。"
related_triggers:
  - cover.awning_opened
---

**遮阳篷已关闭**触发器在目标遮阳篷变为关闭状态时触发。当你希望 Home Assistant 在遮阳篷关闭时立即做出反应时，可以使用它。

此触发器适用于照明、通知，以及需要在遮阳篷关闭后立即运行的日常任务。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**遮阳篷已关闭**。
5. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择遮阳篷所在的区域，例如露台或客厅。你也可以选择楼层、设备、特定实体或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入遮阳篷必须保持关闭多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个遮阳篷时，控制触发器何时触发。选择**每个**表示任一目标遮阳篷关闭时都触发，**第一个**表示仅在第一个目标遮阳篷关闭时触发，**全部**表示仅在所有目标遮阳篷都关闭后触发。默认为**每个**。
  required: false
For at least:
  description: 遮阳篷必须保持关闭多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `cover.awning_closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: cover.awning_closed
  target:
    entity_id: cover.patio_awning
{% endexample %}

当 `cover.patio_awning` 变为关闭状态时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个遮阳篷时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    遮阳篷必须保持关闭多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized awning" example="cover.patio_awning" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用设备类别为遮阳篷的卷帘（cover）实体。
- 如果遮阳篷从**不可用**或**未知**状态恢复，该恢复不算作关闭。
- **至少持续**选项仅在遮阳篷在你设置的整个时间段内保持关闭时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日落后遮阳篷关闭时打开附近的灯

当天黑后遮阳篷关闭时，此自动化会打开附近的灯，以保持该区域易于使用。

- **触发器**：遮阳篷已关闭
  - **目标**：露台遮阳篷
- **动作**：打开灯
  - **目标**：露台灯

{% details "遮阳篷关闭时打开附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the nearby light when the awning closes"
  triggers:
    - trigger: cover.awning_closed
      target:
        entity_id: cover.patio_awning
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.patio_lights
{% endexample %}

{% enddetails %}

### 自动化：你外出时遮阳篷关闭则通知你

如果家中无人时遮阳篷发生变化，此自动化会发送通知，以便你确认这是否符合预期。

- **触发器**：遮阳篷已关闭
  - **目标**：露台遮阳篷
  - **至少持续**：00:00:10
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "遮阳篷关闭时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me if the awning closes while I am away"
  triggers:
    - trigger: cover.awning_closed
      target:
        entity_id: cover.patio_awning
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
        title: "Awning changed"
        message: >
          The awning closed while nobody was home.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
