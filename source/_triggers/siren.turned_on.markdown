---
title: "警报器已开启"
trigger: siren.turned_on
domain: siren
description: "当一个或多个警报器开启时触发。"
related_triggers:
  - siren.turned_off
---

当你希望 Home Assistant 在警报器开始鸣响时立即做出反应时，**警报器已开启**触发器非常有用。你可以用它来发送警报、打开灯光，或在警报器从关闭变为开启的那一刻启动另一个自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的警报器所在的区域。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**警报器已开启**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个警报器时触发器的行为。
7. 在**至少持续**下，设置警报器必须保持开启多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个警报器时，控制触发器何时触发。选择**每个**表示任何目标警报器开启时都触发，**第一个**表示仅在第一个目标警报器开启时触发，**全部**表示仅在所有目标警报器都已开启后触发。
  required: false
For at least:
  description: 警报器必须保持开启多长时间后触发器才会触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `siren.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: siren.turned_on
  target:
    entity_id: siren.entry
{% endexample %}

每当 `siren.entry` 开启时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报器时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    警报器必须保持开启多长时间后触发器才会触发。
    接受类似 `00:05:00` 的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 该触发器仅在警报器从已知的关闭状态变为开启时触发。
- 如果警报器从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 要在警报器停止时做出反应，请使用[警报器已关闭](/home-assistant/triggers/siren.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：警报器响起时发送手机警报

如果你在室外或另一个房间时警报器响起，手机警报可以帮助你立即注意到。此自动化会在入口警报器开始鸣响时立即发送通知。

- **触发器**：警报器已开启
  - **目标**：入口警报器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "警报器响起通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the siren turns on"
  triggers:
    - trigger: siren.turned_on
      target:
        entity_id: siren.entry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Siren started"
        message: >
          The entry siren just turned on.
{% endexample %}

{% enddetails %}

### 自动化：警报器响起时打开门廊灯

在夜间，如果房屋周围有灯光，处理警报器响起的情况会更容易。此自动化会在室外警报器响起时打开门廊灯，方便查看发生了什么。

- **触发器**：警报器已开启
  - **目标**：室外警报器
  - **至少持续**：00:00:05
- **动作**：打开灯

{% details "警报器响起时点亮门廊的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on porch lights when the siren starts"
  triggers:
    - trigger: siren.turned_on
      target:
        entity_id: siren.outdoor
      options:
        for: "00:00:05"
  actions:
    - action: light.turn_on
      target:
        area_id: porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
