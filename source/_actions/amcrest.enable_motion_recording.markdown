---
title: 启用移动侦测录像
action: amcrest.enable_motion_recording
domain: amcrest
description: "让摄像头在检测到移动时录制一段视频。"
related_actions:
  - amcrest.disable_motion_recording
  - amcrest.enable_recording
  - amcrest.disable_recording
---

通过此动作，您可以让 Amcrest 或 Dahua 摄像头在检测到移动时，将一段视频录制到其已配置的存储位置。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Amcrest: Enable motion recording**。
6. 在 **Entity** 中，选择您想要控制的摄像头。
7. 选择 **Save**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.enable_motion_recording`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.enable_motion_recording
  target:
    entity_id: camera.driveway
{% endexample %}

这会让 `camera.driveway` 摄像头在检测到移动时录制一段视频。

此动作没有其他选项。

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在 UI 中，此动作使用 **Entity** 字段而不是目标。您可以在那里选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
