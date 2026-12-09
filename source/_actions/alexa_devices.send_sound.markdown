---
title: 播放声音
action: alexa_devices.send_sound
domain: alexa_devices
description: "在设备上播放内置的 Alexa 声音之一。"
related_actions:
  - alexa_devices.send_text_command
  - alexa_devices.send_info_skill
---

通过此动作，您可以在设备上播放内置的 Alexa 声音之一，例如门铃铃声、狗叫声或小号声。这是为您的自动化添加声音提醒的快捷方式。

可用声音来自 Amazon 的声音库。在用户界面中，您可以从列表中选择一个。如果您需要更多声音或更丰富的音频，请改用带有[高级标记](/home-assistant/integrations/alexa_devices/#notifications)的 notify 实体。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Alexa Devices: Send sound**。
6. 选择应播放声音的设备。
7. 在 **Alexa Skill 声音文件**字段中，选择您要播放的声音。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 应播放声音的 Alexa 设备。
Alexa Skill sound file:
  description: 要播放的声音，从内置 Alexa 声音列表中选择。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `alexa_devices.send_sound`。一个基本示例如下：

{% example %}
action: |
  action: alexa_devices.send_sound
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    sound: amzn_sfx_doorbell_chime_01
{% endexample %}

这会在所选的 Alexa 设备上播放门铃铃声。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 应播放声音的 Alexa 设备的 ID。
  required: true
  type: string
sound:
  description: >
    要播放的声音的标识符，例如 `amzn_sfx_doorbell_chime_01`。用户界面会以友好名称列出可用声音。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 仅支持 Amazon 内置声音库中的声音。对于其他音频或语音，请使用带有[高级标记](/home-assistant/integrations/alexa_devices/#notifications)的 notify 实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到移动时播放门铃声音

当前门的摄像头检测到移动时，在 Alexa 设备上播放门铃铃声。

- **触发器**：状态改变：前门移动传感器变为 _on_
- **动作**：Alexa Devices: Send sound

{% details "检测到移动时播放门铃声音的 YAML 示例" %}

{% example %}
automation: |
  alias: "Doorbell sound on front door motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: alexa_devices.send_sound
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        sound: amzn_sfx_doorbell_chime_01
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
