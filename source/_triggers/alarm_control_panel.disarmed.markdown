---
title: "警报已撤防"
trigger: alarm_control_panel.disarmed
domain: alarm_control_panel
description: "当一个或多个警报被撤防时触发。"
related_triggers:
  - alarm_control_panel.armed
  - alarm_control_panel.triggered
---

**警报已撤防**触发器在警报控制面板{% term entity %}切换到已撤防状态后触发。您可以用它在警报关闭的那一刻启动"欢迎回家"例程：打开玄关灯、将恒温器设置为舒适的温度、解锁前门，或播放您最喜欢的播放列表。无论您是通过键盘、应用程序还是自动化进行撤防，此触发器都会立即响应。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**警报已撤防**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个警报面板时触发器的行为。
7. 在**至少持续**下，设置警报必须保持已撤防状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个警报面板时，控制触发器何时触发。选择**每个**表示任何目标面板撤防时都触发，**第一个**表示仅当组中第一个面板撤防时触发，或**全部**表示仅在所有目标面板都撤防后触发。
  required: false
  default: Each
For at least:
  description: 警报必须保持已撤防状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.disarmed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.disarmed
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 切换到已撤防状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报面板时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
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
- 无论警报之前处于哪种布防模式，此触发器都会触发。当警报从其他有效状态切换到已撤防时它会响应，包括离家布防、自定义旁路布防、在家布防、夜间布防、度假布防和已触发状态。
- 若要在警报布防（而非撤防）时做出响应，请使用[警报已布防](/home-assistant/triggers/alarm_control_panel.armed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：欢迎回家——灯光与舒适温度

当警报被撤防时，说明有人刚进门。打开玄关灯并将恒温器设置为舒适的温度，让房子从进门第一步起就温暖宜人。

- **触发器**：警报已撤防
  - **目标**：家庭警报面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：打开灯
  - **目标**：玄关灯
- **动作**：设置恒温器目标温度
  - **目标温度**：`21` 度

{% details "YAML example for a welcome-home routine" %}

{% example %}
automation: |
  alias: "Welcome home routine"
  triggers:
    - trigger: alarm_control_panel.disarmed
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        area_id: entryway
    - action: climate.set_temperature
      target:
        entity_id: climate.thermostat
      data:
        temperature: 21
{% endexample %}

{% enddetails %}

### 自动化：度假归来撤防时停止在家模拟

当您度假回家并撤防警报时，关闭在家模拟辅助元素，让灯光停止随机循环。您的房子恢复正常运行。

- **触发器**：警报已撤防
  - **目标**：家庭警报面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：关闭输入布尔值
  - **目标**：度假模式辅助元素

{% details "YAML example for ending vacation simulation" %}

{% example %}
automation: |
  alias: "End vacation mode on disarm"
  triggers:
    - trigger: alarm_control_panel.disarmed
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.vacation_mode
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
