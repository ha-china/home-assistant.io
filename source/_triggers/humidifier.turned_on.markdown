---
title: "加湿器已开启"
trigger: humidifier.turned_on
domain: humidifier
description: "当一个或多个加湿器开启时触发。"
related_triggers:
  - humidifier.turned_off
  - humidifier.started_humidifying
  - humidifier.started_drying
---

**加湿器已开启**触发器在加湿器{% term entity %}开启后触发。您可以用它在设备通电的那一刻启动自动化，无论是您手动开启、通过应用开启，还是通过其他自动化开启。

当您针对多个加湿器时，**触发时机**选项控制触发器何时触发。您可以设置它在任意一个目标加湿器首次开启时触发，仅在所有目标加湿器都已开启后触发，或者在其中任意一个每次开启时都触发。

{% include triggers/ui_header.md %}

要在自动化中使用**加湿器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的加湿器所在的区域（如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**加湿器已开启**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制针对多个加湿器时触发器的行为。
7. 在**至少持续**下，设置加湿器必须保持开启多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - **每个**（默认）：任意一个目标加湿器每次开启时都触发。
    - **首个**：仅当一组中的第一个开启时触发。
    - **全部**：仅在所有目标加湿器都已开启后触发。
  required: false
For at least:
  description: 加湿器必须保持开启多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**加湿器已开启**写作 `humidifier.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidifier.turned_on
  target:
    entity_id: humidifier.bedroom
{% endexample %}

每当 `humidifier.bedroom` 从关闭状态转换为开启状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - `each`（默认）：任意一个目标加湿器每次开启时都触发。
    - `first`：仅当一组中的第一个开启时触发。
    - `all`：仅在所有目标加湿器都已开启后触发。
  required: false
  type: string
  default: each
for:
  description: |
    加湿器必须保持开启多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在加湿器保持开启 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 该触发器仅在加湿器从已知的有效状态转换时触发。如果加湿器从**不可用**或**未知**状态恢复，触发器不会因该恢复而触发。
- 开启加湿器并不一定意味着它立即开始主动加湿。若要在加湿实际开始时做出反应，请改用[加湿器开始加湿](/home-assistant/triggers/humidifier.started_humidifying/)。
- 若要对相反的转换做出反应，请使用[加湿器已关闭](/home-assistant/triggers/humidifier.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：卧室加湿器通电时开启风扇

当卧室加湿器开启时，启动低速风扇，以帮助将湿气更均匀地分布到整个房间。

- **触发器**：加湿器已开启
  - **目标**：卧室加湿器
- **动作**：开启风扇
  - **目标**：卧室风扇
  - **百分比**：`30`%

{% details "加湿器开启时运行风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start fan when bedroom humidifier turns on"
  triggers:
    - trigger: humidifier.turned_on
      target:
        entity_id: humidifier.bedroom
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom
      data:
        percentage: 30
{% endexample %}

{% enddetails %}

### 自动化：夜间婴儿房加湿器开启时发送通知

如果婴儿房加湿器在夜间开启，则向您的手机发送一条静默通知，让您无需查看应用即可知道空气质量正在得到维护。

- **触发器**：加湿器已开启
  - **目标**：婴儿房加湿器
  - **触发时机**：每个
- **条件**：时间在 22:00 到 07:00 之间
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "夜间婴儿房加湿器通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify on nursery humidifier at night"
  triggers:
    - trigger: humidifier.turned_on
      target:
        entity_id: humidifier.nursery
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: time
      after: "22:00:00"
      before: "07:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Nursery humidifier turned on."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
