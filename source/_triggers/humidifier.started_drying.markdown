---
title: "加湿器开始除湿"
trigger: humidifier.started_drying
domain: humidifier
description: "当一个或多个加湿器开始除湿时触发。"
related_triggers:
  - humidifier.turned_on
  - humidifier.started_humidifying
---

**加湿器开始除湿**触发器会在加湿器{% term entity %}开始主动从空气中去除水分时触发。这通常适用于除湿机以及具有除湿设备类别的设备，这类设备在达到目标湿度后会暂停，并在空气再次变得过于潮湿时恢复工作。

使用此触发器可以跟踪除湿周期、在空气变得过于潮湿时发送提醒，或协调设备正在主动除湿时应执行的其他动作。

当您针对多个加湿器时，**触发时机**选项控制触发器的触发方式。

{% include triggers/ui_header.md %}

要在自动化中使用**加湿器开始除湿**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的除湿机所在的区域（例如地下室或浴室）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**加湿器开始除湿**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制针对多个设备时触发器的行为。
7. 在**至少持续**下，设置设备必须主动除湿多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个设备时，控制触发器的触发方式：

    - **每个**（默认）：任何目标设备开始除湿时都会触发。
    - **第一个**：仅在第一台开始除湿的设备上触发。
    - **全部**：仅在所有目标设备都开始除湿后触发。
  required: false
For at least:
  description: 设备必须主动除湿多长时间后触发器才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**加湿器开始除湿**表示为 `humidifier.started_drying`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidifier.started_drying
  target:
    entity_id: humidifier.basement_dehumidifier
{% endexample %}

每当 `humidifier.basement_dehumidifier` 开始主动从空气中去除水分时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个设备时，控制触发器的触发方式：

    - `each`（默认）：任何目标设备开始除湿时都会触发。
    - `first`：仅在第一台开始除湿的设备上触发。
    - `all`：仅在所有目标设备都开始除湿后触发。
  required: false
  type: string
  default: each
for:
  description: |
    设备必须主动除湿多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在设备已主动除湿 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 使用代表除湿机或能够报告除湿状态的多模式设备的加湿器实体。
- **加湿器开始除湿**独立于[加湿器已开启](/home-assistant/triggers/humidifier.turned_on/)触发。除湿机可以处于开启状态但处于空闲状态（空气已经足够干燥），**加湿器开始除湿**仅在开始主动除湿时触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：地下室过于潮湿时发出提醒

当地下室除湿机重新开始运行时，说明空气已变得过于潮湿。发送通知，以便您检查是否存在需要处理的潮湿问题。

- **触发器**：加湿器开始除湿
  - **目标**：地下室除湿机
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "地下室湿度提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when basement dehumidifier starts"
  triggers:
    - trigger: humidifier.started_drying
      target:
        entity_id: humidifier.basement_dehumidifier
      options:
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Basement dehumidifier started drying. Humidity may be high."
{% endexample %}

{% enddetails %}

### 自动化：除湿机启动时关闭窗户

当除湿机开始除湿时，自动关闭所有打开的电动窗户，以防止更多潮湿空气进入并增加设备的工作负担。Home Assistant 通过 [Velux](/home-assistant/integrations/velux/)、[Somfy](/home-assistant/integrations/somfy/) 和 [KNX](/home-assistant/integrations/knx/) 等集成支持电动窗户。

- **触发器**：加湿器开始除湿
  - **目标**：地下室除湿机
- **动作**：关闭窗帘罩（cover）
  - **目标**：地下室区域

{% details "除湿开始时关闭窗户的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close windows when dehumidifier starts"
  triggers:
    - trigger: humidifier.started_drying
      target:
        entity_id: humidifier.basement_dehumidifier
  actions:
    - action: cover.close_cover
      target:
        area_id: basement
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
