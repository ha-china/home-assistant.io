---
title: "开始录制"
action: qvr_pro.start_record
domain: qvr_pro
description: "在您的 QVR Pro 服务器上开始录制摄像头通道。"
related_actions:
  - qvr_pro.stop_record
---

使用此操作在您的 [QVR Pro](/home-assistant/integrations/qvr_pro/) 服务器上开始录制摄像头通道。例如，在检测到移动时开始录制，或者在外出时进行录制。

{% include actions/ui_header.md %}

要从自动化或脚本中开始录制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **QVR Pro: Start record**。
6. 在 **GUID** 中，输入摄像头通道的 GUID。关于在哪里可以找到它，请参阅下方的选项。
7. 选择 **保存**。

此操作不支持目标。您需要改用 **GUID** 选项来选择摄像头通道。

### UI 中的选项

{% options_ui %}
GUID:
  description: 要开始录制的摄像头通道的 GUID。Home Assistant 中的每个 QVR Pro 摄像头都会在 `qvr_guid` 属性中显示其 GUID。您可以在 {% my tools_states title="**设置** > **工具** > **状态**" %} 下找到它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `qvr_pro.start_record`。一个基本示例如下：

{% example %}
action: |
  action: qvr_pro.start_record
  data:
    guid: "245EBE933C0A597EBE865C0A245E0002"
{% endexample %}

这将开始录制具有该 GUID 的摄像头通道。

### YAML 中的选项

{% options_yaml %}
guid:
  description: 要开始录制的摄像头通道的 GUID。Home Assistant 中的每个 QVR Pro 摄像头都会在 `qvr_guid` 属性中显示它。
  required: true
  type: string
{% endoptions_yaml %}

## 温馨提示

- 录制内容存储在您的 QVR Pro 服务器上，而不是 Home Assistant 中。
- 要停止录制，请使用 [Stop record](/home-assistant/actions/qvr_pro.stop_record/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到移动时录制车道

一旦移动传感器检测到移动，立即开始录制 QVR Pro 服务器上的车道摄像头。

- **触发器**：状态改变
  - **实体**：车道移动（`binary_sensor.driveway_motion`）
  - **到**：已检测
- **动作**：QVR Pro: Start record
  - **GUID**：`YOUR_CHANNEL_GUID`

{% details "检测到移动时录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Record the driveway when motion is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "on"
  actions:
    - action: qvr_pro.start_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}

### 自动化：外出时录制车道

当您将警报设置为外出模式时，开始录制车道摄像头。

- **触发器**：状态改变
  - **实体**：家庭警报（`alarm_control_panel.home`）
  - **到**：外出布防
- **动作**：QVR Pro: Start record
  - **GUID**：车道摄像头通道的 GUID

{% details "外出时录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Record the driveway while I'm away"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home
      to: "armed_away"
  actions:
    - action: qvr_pro.start_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
