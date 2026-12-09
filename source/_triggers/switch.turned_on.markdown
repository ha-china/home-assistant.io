---
title: "开关已打开"
trigger: switch.turned_on
domain: switch
description: "当一个或多个开关打开时触发。"
related_triggers:
  - switch.turned_off
---

当你希望开关一被激活就执行其他操作时，**开关已打开**触发器就非常有用。可以用它来启动相关设备、发送提醒，或在开关打开一段时间后开始一个定时流程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要监控的开关。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择**开关已打开**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置开关必须保持打开多长时间后触发器才会触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个开关时，控制触发器是为**每个**开关触发、仅为**第一个**开关触发，还是在**全部**目标开关都打开后触发。
  required: false
For at least:
  description: 开关必须保持打开多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `switch.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: switch.turned_on
  target:
    entity_id: switch.coffee_machine
{% endexample %}

只要 `switch.coffee_machine` 打开，就会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个开关时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 开关必须保持打开多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="switch or toggle helper" example="switch.coffee_maker" %}

{% include triggers/behavior.md %}

## 了解更多

- 你可以使用开关实体和[开关辅助元素（toggle helper）](/home-assistant/integrations/input_boolean/)（`input_boolean`）作为[目标](/home-assistant/docs/automation/targets/)。
- 处于 `unknown` 或 `unavailable` 状态的开关不算作已打开。
- 如果开关在**至少持续**时间结束前关闭，计时器将重置。
- 若要在开关停止时做出反应，请使用[开关已关闭](/home-assistant/triggers/switch.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：熨斗打开时间过长后切断电源

如果你的熨斗插在智能电源插头上，并且打开超过 15 分钟，此自动化会切断电源，以免它在无人看管的情况下持续加热。

- **触发器**：开关已打开
  - **目标**：熨斗电源插头
  - **触发条件**：每个
  - **至少持续**：00:15:00
- **动作**：关闭开关
  - **目标**：熨斗电源插头

{% details "YAML example for cutting power to the iron" %}

{% example %}
automation: |
  alias: "Cut power to iron after 15 minutes"
  triggers:
    - trigger: switch.turned_on
      target:
        entity_id: switch.iron_power_plug
      options:
        for: "00:15:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.iron_power_plug
{% endexample %}

{% enddetails %}

### 自动化：淋浴灯打开时启动浴室排气扇

当淋浴灯亮起时，启动浴室排气扇以减少湿气积聚。

- **触发器**：开关已打开
  - **目标**：淋浴灯开关
- **动作**：打开风扇
  - **目标**：浴室风扇

{% details "YAML example for starting the bathroom fan" %}

{% example %}
automation: |
  alias: "Bathroom fan with shower light"
  triggers:
    - trigger: switch.turned_on
      target:
        entity_id: switch.shower_light
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
