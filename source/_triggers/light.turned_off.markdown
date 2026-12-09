---
title: "灯已关闭"
trigger: light.turned_off
domain: light
description: "在一个或多个灯关闭时触发。"
related_triggers:
  - light.turned_on
  - light.brightness_changed
---

**灯已关闭**触发器在灯{% term entity %}关闭后触发。当灯变暗的那一刻启动自动化，无论是有人拨动了物理开关、在用户界面中按下了按钮，还是调用了动作。

当您针对多个灯时，触发器的**行为**选项控制其何时触发。您可以让它第一次有任何目标灯关闭时触发、最后一盏目标灯关闭时触发，或者每次任何一盏灯关闭时都触发。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**灯已关闭**。
5. 在**目标**下，选择要监视的对象：
    - 要监视特定的灯，请选择该实体。
    - 要监视房间中的所有灯，请选择一个区域。
    - 要监视楼层上的所有灯，请选择一个楼层。
    - 要监视共享标签的灯，请选择一个标签。
6. 在**触发时机**下，选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置灯必须保持关闭多长时间后触发器才作出反应。保持为零则立即反应。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当针对多个灯时，控制触发器何时触发。选择**每个**可在任何目标灯每次关闭时触发，选择**第一个**仅在开启的灯组中第一盏关闭时触发，或选择**全部**仅在所有目标灯都关闭后触发。
  required: false
For at least:
  description: 灯必须保持关闭多长时间后触发器才作出反应。默认为零，即立即反应。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `light.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: light.turned_off
  target:
    entity_id: light.kitchen
{% endexample %}

每当 `light.kitchen` 从开启变为关闭时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个灯时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    灯必须保持关闭多长时间后触发器才作出反应。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 了解更多

- 触发器仅在灯从已知的有效状态转换时触发。从不可用（`unavailable`）或未知状态（`unknown`）转换为关闭不算在内。
- 要对相反的转换作出反应，请使用[灯已开启](/home-assistant/triggers/light.turned_on/)。
- 将此触发器与 `all` 行为配合使用，可在区域中所有灯都关闭时运行某些操作，例如当客厅所有灯都关闭时关闭电视。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：夜间最后一盏灯关闭时布防警报

当深夜家中最后一盏灯关闭时，自动布防警报。这是在不忘记安全的前提下省去手动操作的好方法。

- **触发器**：灯已关闭
- **目标**：所有灯（按标签）
- **触发时机**：全部
- **条件**：时间在 22:30 之后
- **动作**：离家模式布防警报

{% details "YAML example for an arm-on-last-light automation" %}

{% example %}
automation: |
  alias: "Arm alarm when last light off"
  triggers:
    - trigger: light.turned_off
      target:
        label_id: all_lights
      options:
        behavior: all
  conditions:
    - condition: time
      after: "22:30:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
{% endexample %}

{% enddetails %}

### 自动化：客厅变暗时关闭媒体播放器

当客厅所有灯都关闭时，停止客厅音箱上正在播放的内容。既省电又安静。

- **触发器**：灯已关闭
- **目标**：客厅区域
- **触发时机**：全部
- **动作**：关闭媒体播放器
  - **目标**：客厅音箱

{% details "YAML example for auto-pausing media when the room goes dark" %}

{% example %}
automation: |
  alias: "Stop media when living room dark"
  triggers:
    - trigger: light.turned_off
      target:
        area_id: living_room
      options:
        behavior: all
  actions:
    - action: media_player.turn_off
      target:
        entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
