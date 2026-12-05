---
title: "快照"
action: agent_dvr.snapshot
domain: agent_dvr
description: "在 Agent DVR 摄像头上拍摄照片。"
related_actions:
  - agent_dvr.start_recording
---

使用此操作在 Agent DVR 摄像头上拍摄照片。快照由 Agent DVR 捕获并存储。

{% include actions/ui_header.md %}

要从自动化或脚本中拍摄快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加操作**。
5. 选择你想要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择你的 Agent DVR 摄像头。
6. 从该目标显示的操作中，选择 **快照**。
7. 选择 **保存**。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `agent_dvr.snapshot`。一个基本示例如下所示：

{% example %}
action: |
  action: agent_dvr.snapshot
  target:
    entity_id: camera.living_room
{% endexample %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
