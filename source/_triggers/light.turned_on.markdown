---
title: "灯已打开"
trigger: light.turned_on
domain: light
description: "在一个或多个灯打开时触发。"
related_triggers:
  - light.turned_off
  - light.brightness_changed
---

**灯已打开**（Light turned on）触发器在灯{% term entity %}打开后触发。您可以用它在灯亮起的瞬间启动自动化，无论是有人按下了物理开关、在用户界面中按下了按钮，还是在另一个自动化中调用了动作。

当您以多个灯为目标时，触发器的**行为**（behavior）选项控制其何时触发。您可以让它第一次有目标灯打开时触发、最后一个目标灯打开时触发，或者每次任何一个灯打开时都触发。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**灯已打开**。
5. 在**目标**（Targets）下，选择要监视的对象：
    - 要监视特定的灯，请选择该实体。
    - 要监视房间中的所有灯，请选择一个区域。
    - 要监视楼层上的所有灯，请选择一个楼层。
    - 要监视共享标签的灯，请选择一个标签。
6. 在**触发时机**（Trigger when）下，选择**每个**（Each）、**第一个**（First）或**全部**（All），以控制以多个灯为目标时触发器的行为。
7. 在**至少持续**（For at least）下，设置灯必须保持打开多长时间后触发器才作出反应。保持为零则立即作出反应。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当以多个灯为目标时，控制触发器何时触发。选择**每个**（Each）表示每次任何一个目标灯打开时都触发，**第一个**（First）表示仅当一组关闭的灯中第一个打开时触发，或**全部**（All）表示仅在所有目标灯都打开后触发。
  required: false
For at least:
  description: 灯必须保持打开多长时间后触发器才作出反应。默认为零，即立即作出反应。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `light.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: light.turned_on
  target:
    entity_id: light.kitchen
{% endexample %}

每当 `light.kitchen` 从关闭变为打开时，都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个灯为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    灯必须保持打开多长时间后触发器才作出反应。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 谨记

- 触发器仅在灯从已知的有效状态发生转变时触发。如果灯从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 将此触发器与[灯已关闭](/home-assistant/conditions/light.is_off/)搭配使用，以确保自动化仅在预期目标之前处于关闭状态时才运行。
- 要对相反的转变作出反应，请使用[灯已关闭](/home-assistant/triggers/light.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：夜间走廊灯亮起时发送通知

当日落后走廊灯打开时，发送手机通知，让您知道有人在家中走动。

- **触发器**：灯已打开
  - **目标**：走廊灯
  - **触发时机**：每个
- **条件**：太阳位于地平线以下
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "夜间走廊通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify on hallway light at night"
  triggers:
    - trigger: light.turned_on
      target:
        entity_id: light.hallway
      options:
        behavior: each
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Hallway light just turned on."
{% endexample %}

{% enddetails %}

### 自动化：早晨楼下任何灯亮起时播放欢迎音乐

当早晨楼下第一盏灯打开时，开始播放轻柔的播放列表，让您走进一个充满活力的房间。

- **触发器**：灯已打开
- **目标**：楼下区域
- **触发时机**：第一个
- **条件**：时间在 06:00 到 10:00 之间
- **动作**：播放指定媒体
  - **目标**：厨房媒体播放器
  - **媒体内容 ID**：`spotify:playlist:37i9dQZF1DXdwmD5Q7Gxah`
  - **媒体内容类型**：`music`

{% details "早晨欢迎播放列表的 YAML 示例" %}

{% example %}
automation: |
  alias: "Welcome music on first downstairs light"
  triggers:
    - trigger: light.turned_on
      target:
        area_id: downstairs
      options:
        behavior: first
  conditions:
    - condition: time
      after: "06:00:00"
      before: "10:00:00"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.kitchen
      data:
        media_content_id: "spotify:playlist:37i9dQZF1DXdwmD5Q7Gxah"
        media_content_type: music
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
