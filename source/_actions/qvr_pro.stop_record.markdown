---
title: "停止录像"
action: qvr_pro.stop_record
domain: qvr_pro
description: "停止在您的 QVR Pro 服务器上录制摄像头通道。"
related_actions:
  - qvr_pro.start_record
---

使用此动作停止在您的 [QVR Pro](/home-assistant/integrations/qvr_pro/) 服务器上录制摄像头通道。用于停止您通过[开始录像](/home-assistant/actions/qvr_pro.start_record/)启动的录制。

{% include actions/ui_header.md %}

要从自动化或脚本中停止录制：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **QVR Pro: 停止录像**。
6. 在 **GUID** 中，输入摄像头通道的 GUID。有关在哪里找到它，请参阅下面的选项。
7. 选择 **保存**。

此动作不支持目标。您需要改用 **GUID** 选项来选择摄像头通道。

### UI 中的选项

{% options_ui %}
GUID:
  description: 要停止录制的摄像头通道的 GUID。Home Assistant 中的每个 QVR Pro 摄像头都会在 `qvr_guid` 属性中显示其 GUID。您可以在 {% my tools_states title="**设置** > **工具** > **状态**" %} 下找到它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `qvr_pro.stop_record`。一个基本示例如下：

{% example %}
action: |
  action: qvr_pro.stop_record
  data:
    guid: "245EBE933C0A597EBE865C0A245E0002"
{% endexample %}

这将停止录制具有该 GUID 的摄像头通道。

### YAML 中的选项

{% options_yaml %}
guid:
  description: 要停止录制的摄像头通道的 GUID。Home Assistant 中的每个 QVR Pro 摄像头都会在 `qvr_guid` 属性中显示它。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 录像存储在您的 QVR Pro 服务器上，而不是 Home Assistant 中。
- 要再次开始录制，请使用[开始录像](/home-assistant/actions/qvr_pro.start_record/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当车道恢复安静时停止录制

当运动传感器在 2 分钟内未检测到运动时，停止录制车道摄像头。

- **触发器**：状态改变
  - **实体**：车道运动（`binary_sensor.driveway_motion`）
  - **到**：无
  - **持续至少**：2 分钟
- **动作**：QVR Pro: 停止录像
  - **GUID**：`YOUR_CHANNEL_GUID`

{% details "当环境安静时停止录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop recording when the driveway is quiet"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "off"
      for:
        minutes: 2
  actions:
    - action: qvr_pro.stop_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}

### 自动化：当您撤防警报时停止录制

当您到家并撤防警报时，停止录制车道摄像头。

- **触发器**：状态改变
  - **实体**：家庭警报（`alarm_control_panel.home`）
  - **到**：已撤防
- **动作**：QVR Pro: 停止录像
  - **GUID**：车道摄像头通道的 GUID

{% details "当您撤防警报时停止录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop recording when I disarm the alarm"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home
      to: "disarmed"
  actions:
    - action: qvr_pro.stop_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
