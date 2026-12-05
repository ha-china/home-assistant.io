---
title: "启用警报"
action: agent_dvr.enable_alerts
domain: agent_dvr
description: "为 Agent DVR 摄像头启用警报事件。"
related_actions:
  - agent_dvr.disable_alerts
---

使用此操作为 Agent DVR 摄像头启用警报事件。启用警报后，Agent DVR 会为该摄像头生成警报事件，例如在检测到移动时。

{% include actions/ui_header.md %}

要从自动化或脚本中启用警报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Agent DVR 摄像头。
6. 在该目标显示的动作中，选择 **Enable alerts**。
7. 选择 **Save**。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `agent_dvr.enable_alerts`。一个基本示例如下：

{% example %}
action: |
  action: agent_dvr.enable_alerts
  target:
    entity_id: camera.living_room
{% endexample %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
