---
title: "吸尘器开始返回充电座"
trigger: vacuum.started_returning
domain: vacuum
description: "当一个或多个吸尘器开始返回充电座时触发。"
related_triggers:
  - vacuum.returned_to_dock
  - vacuum.started_cleaning
---

**吸尘器开始返回充电座**触发器会在吸尘器完成当前活动并前往其充电站时触发。您可以用它来自动化清洁后的事件、通知或充电座准备流程。

可以用它为机器人经过昏暗的走廊做好准备、播报清洁即将完成，或者关闭仅在主动清洁进行期间才有意义的模式。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开或创建一个自动化。
3. 在**When**部分，选择**Add trigger**。
4. 搜索**Vacuum cleaner started returning to dock**。
5. 选择目标（单个/群组、区域或楼层）。
6. 根据需要选择**Trigger when**：**Each**、**First**或**All**。
7. 在**For at least**下，输入触发器触发前吸尘器必须持续返回的时长。
8. 保存自动化。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当监控多台吸尘器时，控制触发器何时触发。选择**Each**表示任何目标吸尘器开始返回时都触发，**First**表示仅在第一个返回事件时触发，**All**表示仅在所有目标吸尘器都已开始返回后触发。
  required: false
For at least:
  description: 触发器触发前吸尘器必须持续返回的时长。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vacuum.started_returning`。一个基本示例如下：

{% example %}
trigger: |
  trigger: vacuum.started_returning
  target:
    entity_id:
      - vacuum.upstairs
      - vacuum.downstairs
  options:
    behavior: first
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台吸尘器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前吸尘器必须持续返回的时长。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器仅在吸尘器实际开始返回其充电座时触发。
- 如果吸尘器从 `unavailable` 或 `unknown` 状态恢复在线，这不算作返回充电座事件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：吸尘器返回时打开走廊灯

如果您的吸尘器停放在家中较暗的角落，您可以在它开始返回时打开附近的灯，让它能沿着清晰的路径完成返程。

- **触发器**：吸尘器开始返回充电座
  - **目标**：楼下的吸尘器
- **条件**：太阳位于地平线以下
- **动作**：打开灯
  - **目标**：走廊的灯

{% details "YAML example for lighting the path back to the dock" %}

{% example %}
automation: |
  alias: "Light path for returning vacuum"
  triggers:
    - trigger: vacuum.started_returning
      target:
        entity_id: vacuum.downstairs
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
