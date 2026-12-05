---
title: "禁用警报"
action: agent_dvr.disable_alerts
domain: agent_dvr
description: "禁用 Agent DVR 摄像头的警报事件。"
related_actions:
  - agent_dvr.enable_alerts
---

使用此动作可禁用 Agent DVR 摄像头的警报事件。禁用警报后，Agent DVR 将停止为该摄像头生成警报事件。

{% include actions/ui_header.md %}

要从自动化或脚本中禁用警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 Agent DVR 摄像头。
6. 从该目标显示的动作中，选择 **禁用警报**。
7. 选择 **保存**。

### UI 中的选项

此动作在 UI 中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作引用为 `agent_dvr.disable_alerts`。一个基本示例如下：

{% example %}
action: |
  action: agent_dvr.disable_alerts
  target:
    entity_id: camera.living_room
{% endexample %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
