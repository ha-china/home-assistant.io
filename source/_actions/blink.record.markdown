---
title: "录制"
action: blink.record
domain: blink
description: "请求 Blink 摄像头录制一段新的视频片段。"
related_actions:
  - blink.trigger_camera
  - blink.save_video
  - blink.save_recent_clips
---

**Blink: Record**（录制）动作会请求 Blink 摄像头录制一段新的视频片段。

当您想通过自动化（automation）或脚本（script）来捕捉一段视频时，这个功能非常实用，例如在家中其他位置检测到移动时。

{% include actions/ui_header.md %}

要从自动化或脚本中录制一段视频：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要用于录制的 Blink 摄像头。
6. 在该目标显示的动作中，在 **Blink** 下，选择 **录制**。
7. 选择 **保存**。

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `blink.record`。一个基本示例如下：

{% example %}
action: |
  action: blink.record
  target:
    entity_id: camera.blink_front_door
{% endexample %}

此动作在 YAML 中没有额外选项。

{% include actions/targets.md domain="camera" %}

## 温馨提示

- 连续执行 Blink 动作之间请至少间隔 5 秒。调用过快可能会被限流并忽略。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
