---
title: "开始录制"
action: agent_dvr.start_recording
domain: agent_dvr
description: "在 Agent DVR 摄像头上开始连续录制。"
related_actions:
  - agent_dvr.stop_recording
  - agent_dvr.snapshot
---

使用此动作在 Agent DVR 摄像头上开始连续录制。录制会一直持续，直到你使用[停止录制](/home-assistant/actions/agent_dvr.stop_recording/)动作将其停止。

{% include actions/ui_header.md %}

要从自动化或脚本中开始录制：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标](#targets)），选择你的 Agent DVR 摄像头。
6. 在该目标显示的动作中，选择 **Start recording**。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `agent_dvr.start_recording`。一个基本示例如下：

{% example %}
action: |
  action: agent_dvr.start_recording
  target:
    entity_id: camera.living_room
{% endexample %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
