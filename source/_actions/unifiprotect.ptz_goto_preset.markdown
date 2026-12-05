---
title: PTZ 转到预置位
action: unifiprotect.ptz_goto_preset
domain: unifiprotect
description: "将 UniFi Protect PTZ 摄像头移动到已保存的预置位。"
---

通过此动作，您可以将 <abbr title="pan, tilt, and zoom">PTZ</abbr>（云台）摄像头移动到您之前保存为预置位的位置。当发生某些事情时，可以用它将摄像头对准特定区域，例如在检测到移动时对准车道。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **UniFi Protect: PTZ go to preset**。
6. 在 **摄像头** 字段中，选择您要移动的 PTZ 摄像头。
7. 在 **预置位** 字段中，输入预置位位置的名称。使用 `Home` 表示归位位置。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Camera:
  description: 您要移动的 PTZ 摄像头。
Preset:
  description: 要移动到的预置位位置的名称。使用 `Home` 表示归位位置。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `unifiprotect.ptz_goto_preset`。一个基本示例如下：

{% example %}
action: |
  action: unifiprotect.ptz_goto_preset
  data:
    device_id: 1234567890abcdef1234567890abcdef
    preset: "Home"
{% endexample %}

这会将所选的 PTZ 摄像头移动到其归位位置。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 您要移动的 PTZ 摄像头的 ID。
  required: true
  type: string
preset:
  description: 要移动到的预置位位置的名称。使用 `Home` 表示归位位置。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作仅适用于支持云台（平移、倾斜和变焦）的摄像头。对于其他摄像头，它会报告错误。
- 预置位名称必须与摄像头上保存的预置位匹配。使用 `Home` 表示内置的归位位置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到移动时将摄像头对准车道

当移动传感器检测到活动时，将 PTZ 摄像头移动到车道预置位。

- **触发器**：状态改变：车道移动传感器变为 _on_
- **动作**：UniFi Protect: PTZ go to preset

{% details "检测到移动时将摄像头移动到预置位的 YAML 示例" %}

{% example %}
automation: |
  alias: "Aim camera at driveway on motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "on"
  actions:
    - action: unifiprotect.ptz_goto_preset
      data:
        device_id: 1234567890abcdef1234567890abcdef
        preset: "Driveway"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
