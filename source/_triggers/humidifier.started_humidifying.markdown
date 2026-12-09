---
title: "加湿器开始加湿"
trigger: humidifier.started_humidifying
domain: humidifier
description: "当一个或多个加湿器开始加湿时触发。"
related_triggers:
  - humidifier.turned_on
  - humidifier.started_drying
---

**加湿器开始加湿**触发器会在加湿器{% term entity %}开始主动向空气中增加水分时触发。已开启的加湿器并不一定持续加湿。当达到目标湿度时它会暂停，待空气再次变干后恢复加湿。**加湿器开始加湿**会在其从空闲状态恢复到主动加湿状态时触发。

使用**加湿器开始加湿**来跟踪主动加湿周期，在空气干燥到设备重新启动时发送通知，或协调其他应与其同时运行的设备。

{% include triggers/ui_header.md %}

要在自动化中使用**加湿器开始加湿**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择加湿器所在的区域（如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**加湿器开始加湿**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制针对多个加湿器时触发器的行为。
7. 在**至少持续**下，设置加湿器必须主动加湿多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - **每个**（默认）：任何目标加湿器开始加湿时都会触发。
    - **第一个**：仅在第一个开始加湿的加湿器上触发。
    - **全部**：仅在所有目标加湿器都开始加湿后触发。
  required: false
For at least:
  description: 加湿器必须主动加湿多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**加湿器开始加湿**表示为 `humidifier.started_humidifying`。基本示例如下：

{% example %}
trigger: |
  trigger: humidifier.started_humidifying
  target:
    entity_id: humidifier.bedroom
{% endexample %}

每当 `humidifier.bedroom` 开始主动向空气中增加水分时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个加湿器时，控制触发器何时触发：

    - `each`（默认）：任何目标加湿器开始加湿时都会触发。
    - `first`：仅在第一个开始加湿的加湿器上触发。
    - `all`：仅在所有目标加湿器都开始加湿后触发。
  required: false
  type: string
  default: each
for:
  description: |
    加湿器必须主动加湿多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在加湿器已主动加湿 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- **加湿器开始加湿**独立于[加湿器已开启](/home-assistant/triggers/humidifier.turned_on/)触发。加湿器可以处于开启但空闲的状态，**加湿器开始加湿**仅在其从空闲转为主动加湿时触发。
- 若要对除湿机上的相反转换做出反应，请使用[加湿器开始除湿](/home-assistant/triggers/humidifier.started_drying/)。
- 如果你的设备是除湿机，它移除水分而非增加水分。请改用[加湿器开始除湿](/home-assistant/triggers/humidifier.started_drying/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：婴儿房需要更多湿度时通知

当婴儿房加湿器在暂停后重新开始加湿时，说明空气已经变干。发送一条温和的通知，让你知道加湿周期在夜间已重新开始。

- **触发器**：加湿器开始加湿
  - **目标**：婴儿房加湿器
  - **触发条件**：每个
- **条件**：时间在 22:00 到 07:00 之间
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a nursery humidity cycle alert" %}

{% example %}
automation: |
  alias: "Alert when nursery starts humidifying at night"
  triggers:
    - trigger: humidifier.started_humidifying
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
        message: "Nursery humidifier started humidifying."
{% endexample %}

{% enddetails %}

### 自动化：打开风扇帮助分散水分

当卧室加湿器开始加湿时，打开低速风扇，使水分更均匀地分布到整个房间。

- **触发器**：加湿器开始加湿
  - **目标**：卧室加湿器
- **动作**：打开风扇
  - **目标**：卧室风扇
  - **百分比**：`30`%

{% details "YAML example for running a fan when humidifying starts" %}

{% example %}
automation: |
  alias: "Run fan when bedroom humidifies"
  triggers:
    - trigger: humidifier.started_humidifying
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

{% include triggers/stuck.md %}

{% include triggers/related.md %}
