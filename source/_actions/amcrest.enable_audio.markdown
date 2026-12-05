---
title: 启用音频
action: amcrest.enable_audio
domain: amcrest
description: "在 Amcrest 或 Dahua 摄像头上启用音频流。"
related_actions:
  - amcrest.disable_audio
---

使用此动作，你可以在 Amcrest 或 Dahua 摄像头上启用音频流。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始一个新的。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Amcrest: 启用音频**。
6. 在 **实体** 中，选择你要控制的摄像头。
7. 选择 **保存**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `amcrest.enable_audio`。一个基本示例如下所示：

{% example %}
action: |
  action: amcrest.enable_audio
  target:
    entity_id: camera.driveway
{% endexample %}

这会为 `camera.driveway` 摄像头启用音频流。

此动作没有其他选项。

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在 UI 中，此动作有一个 **实体** 字段，而不是目标。在那里，你可以选择一个摄像头。要将设备、区域、楼层或标签用作目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
