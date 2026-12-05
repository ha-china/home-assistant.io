---
title: 发送文本命令
action: alexa_devices.send_text_command
domain: alexa_devices
description: "向 Alexa 设备发送文本命令，就像你亲口说出一样。"
related_actions:
  - alexa_devices.send_sound
  - alexa_devices.send_info_skill
---

通过此动作，你可以使用文本命令来控制 Alexa，而无需对它说话。任何你原本可以口头询问的内容，比如询问时间、调节音量，或控制其他与 Alexa 关联的设备，都可以以文本形式发送。

在自动化中使用它，可以触发那些尚未通过专用 Home Assistant 实体提供的 Alexa 例程和功能。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Alexa Devices: 发送文本命令**。
6. 选择应执行该命令的设备。
7. 在 **Alexa 文本命令**字段中，输入你想要发送的命令。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 应执行该命令的 Alexa 设备。
Alexa text command:
  description: 要发送的命令，按照你口头说出时的写法书写，例如“what's the time”。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alexa_devices.send_text_command`。一个基本示例如下：

{% example %}
action: |
  action: alexa_devices.send_text_command
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    text_command: "what's the time"
{% endexample %}

这会让所选的 Alexa 设备做出回应，就像你询问了它时间一样。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 应执行该命令的 Alexa 设备的 ID。
  required: true
  type: string
text_command:
  description: 要发送的命令，按照你口头说出时的写法书写，例如“what's the time”。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 该命令的行为与口头请求完全相同，因此 Alexa 能通过语音完成的任何操作在这里都应该有效。
- 一些常见用途包括设置音量（`volume 7`）、控制与 Alexa 关联的设备（`turn study lights off`）以及播放媒体（`play BBC Radio 6`）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按下按钮时播报时间

让 Alexa 设备在你按下仪表盘按钮时告诉你时间。

- **触发器**：状态改变
  - **实体**：询问时间辅助元素
- **动作**：Alexa Devices: 发送文本命令

{% details "播报时间的 YAML 示例" %}

{% example %}
automation: |
  alias: "Ask Alexa for the time"
  triggers:
    - trigger: state
      entity_id: input_button.ask_time
  actions:
    - action: alexa_devices.send_text_command
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        text_command: "what's the time"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
