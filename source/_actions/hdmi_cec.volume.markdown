---
title: "音量"
action: hdmi_cec.volume
domain: hdmi_cec
description: "更改 HDMI-CEC 音频系统的音量或静音状态。"
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.send_command
---

**HDMI-CEC: 音量** 动作可更改 HDMI-CEC 音频系统（例如电视或 AV 接收器）的音量。你可以将音量调高或调低若干级，也可以将音频静音或取消静音。

你可以用它让仪表盘按钮或自动化控制音量，例如在门铃响起时自动降低音量。

{% include actions/ui_header.md %}

要从自动化或脚本中更改音量：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 音量**。
6. 设置 **调高** 或 **调低** 多少级，或选择一个 **静音** 选项。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Up:
  description: 将音量提高的级数。
  required: false
Down:
  description: 将音量降低的级数。
  required: false
Mute:
  description: 将音频系统静音、取消静音或切换静音状态。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `hdmi_cec.volume`。一个基本示例如下所示：

{% example %}
action: |
  action: hdmi_cec.volume
  data:
    down: 3
{% endexample %}

这会将音量降低三级。

### YAML 中的选项

{% options_yaml %}
up:
  description: >
    将音量提高的级数。
  required: false
  type: integer
down:
  description: >
    将音量降低的级数。
  required: false
  type: integer
mute:
  description: >
    将音频系统静音、取消静音或切换静音状态。取值为 `on`、`off` 或
    `toggle` 之一。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 每次调用只使用一个选项。如果你需要执行多项操作，请组合使用多个单独的 **HDMI-CEC: 音量** 动作。
- 音频系统必须支持通过 CEC 控制音量，此动作才会生效。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃响起时降低音量

当有人按门铃时，调低音量，以便你能听清对方说话。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **变为**：开启
- **动作**：HDMI-CEC: 音量

{% details "按下门铃时降低音量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower volume on doorbell"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: hdmi_cec.volume
      data:
        down: 5
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
