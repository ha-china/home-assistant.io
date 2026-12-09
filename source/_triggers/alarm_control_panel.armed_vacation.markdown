---
title: "警报布防度假模式"
trigger: alarm_control_panel.armed_vacation
domain: alarm_control_panel
description: "当一个或多个警报切换到度假模式布防状态时触发。"
related_triggers:
  - alarm_control_panel.armed
  - alarm_control_panel.disarmed
---

**警报布防度假模式**触发器在警报控制面板{% term entity %}切换到度假模式布防状态后触发。度假模式适用于长期外出，此时您希望获得最大程度的保护，并让家中看起来仍有人居住。使用此触发器可以启动模拟在家的常规操作，例如按随机时间表开关灯光、暂停邮件投递通知，或在您外出数天或数周时调低恒温器以节省能源。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或入口处）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**警报布防度假模式**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制多个警报面板作为目标时触发器的行为。
7. 在**至少持续**下，设置警报必须保持度假模式布防状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个警报面板作为目标时，控制触发器何时触发。选择**每个**表示任何目标面板布防度假模式时都触发，**首个**表示仅当组中第一个面板布防度假模式时触发，或**全部**表示仅在所有目标面板都布防度假模式后触发。
  required: false
  default: Each
For at least:
  description: 警报必须保持度假模式布防状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.armed_vacation`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.armed_vacation
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 切换到度假模式布防状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当多个警报面板作为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发前状态必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在警报面板从已知的有效状态切换时触发。如果警报面板从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 度假模式专为长期外出设计。对于日常外出，[警报离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/)通常是更合适的选择。
- 将此触发器与模拟在家的自动化配合使用，在您旅行期间威慑入室盗窃。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：度假模式布防时模拟在家

当您以度假模式布防警报时，打开一个其他自动化用于度假模式行为的辅助元素。即使您远在数百英里之外，房子看起来也像有人居住。

- **触发器**：警报布防度假模式
  - **目标**：家庭警报面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：打开输入布尔值
  - **目标**：度假模式辅助元素

{% details "用于模拟在家的 YAML 示例" %}

{% example %}
automation: |
  alias: "Simulate occupancy on vacation"
  triggers:
    - trigger: alarm_control_panel.armed_vacation
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: input_boolean.turn_on
      target:
        entity_id: input_boolean.vacation_mode
{% endexample %}

{% enddetails %}

### 自动化：外出度假时调低恒温器并通知家人

当度假模式激活时，调低恒温器以节省能源，并向每位家庭成员发送消息，确认房屋已进入度假戒备状态。

- **触发器**：警报布防度假模式
  - **目标**：家庭警报面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：设置恒温器目标温度
  - **目标温度**：`15` 度
- **动作**：发送通知消息
  - **目标**：所有家庭成员

{% details "用于度假节能的 YAML 示例" %}

{% example %}
automation: |
  alias: "Vacation energy saving"
  triggers:
    - trigger: alarm_control_panel.armed_vacation
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.thermostat
      data:
        temperature: 15
    - action: notify.send_message
      target:
        label_id: all_household_members
      data:
        message: >
          Vacation mode activated. The thermostat
          is set to 15 degrees and the alarm is
          fully armed.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
