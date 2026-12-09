---
title: "触发摄像头"
action: blink.trigger_camera
domain: blink
description: "请求 Blink 摄像头拍摄一张新图像。"
related_actions:
  - blink.record
  - blink.save_video
  - blink.save_recent_clips
---

**Blink: 触发摄像头** 动作会让 Blink 摄像头拍摄一张新的静态图像。

当你想通过自动化（automation）或脚本（script）获取最新快照时，这个功能非常实用，例如在使用 [camera](/home-assistant/integrations/camera/) 动作将图像保存到某处之前。

{% include actions/ui_header.md %}

要从自动化或脚本中触发摄像头：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择你想要触发的 Blink 摄像头。
6. 在该目标显示的动作中，在 **Blink** 下，选择 **Trigger camera**。
7. 选择 **Save**。

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `blink.trigger_camera`。一个基本示例如下：

{% example %}
action: |
  action: blink.trigger_camera
  target:
    entity_id: camera.blink_front_door
{% endexample %}

此动作在 YAML 中没有额外选项。

{% include actions/targets.md domain="camera" %}

## 温馨提示

- 摄像头传感器（例如温度和 Wi-Fi 信号强度）只会在请求新图像时更新。触发摄像头是刷新它们的一种方式。
- 连续的 Blink 动作之间请至少间隔 5 秒。调用过快可能会被限流并忽略。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：拍照并保存到本地

使用 Blink 摄像头拍摄一张新图像，然后使用 [camera snapshot](/home-assistant/integrations/camera/#action-snapshot) 动作将其保存到本地文件。

- **动作 1**：Blink: Trigger camera
  - **目标**：前门摄像头
- **动作 2**：Camera: Take snapshot
  - **目标**：前门摄像头
  - **文件名**：图像保存的路径

{% details "YAML example for taking a picture and saving it locally" %}

{% example %}
script: |
  alias: "Blink snap picture"
  sequence:
    - action: blink.trigger_camera
      target:
        entity_id: camera.blink_front_door
    - action: camera.snapshot
      target:
        entity_id: camera.blink_front_door
      data:
        filename: "/config/www/my_image.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
