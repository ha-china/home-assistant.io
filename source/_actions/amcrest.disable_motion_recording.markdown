---
title: 禁用移动侦测录像
action: amcrest.disable_motion_recording
domain: amcrest
description: "在检测到移动时，阻止摄像头录制视频片段。"
related_actions:
  - amcrest.enable_motion_recording
  - amcrest.enable_recording
  - amcrest.disable_recording
---

使用此动作，您可以阻止 Amcrest 或 Dahua 摄像头在检测到移动时录制视频片段。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: Disable motion recording**。
6. 在**实体**中，选择您想要控制的摄像头。
7. 选择**保存**。

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.disable_motion_recording`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.disable_motion_recording
  target:
    entity_id: camera.driveway
{% endexample %}

这会阻止 `camera.driveway` 摄像头在检测到移动时录制视频片段。

此动作没有其他选项。

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在用户界面中，此动作使用**实体**字段而不是目标。您可以在那里选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择**在 YAML 中编辑**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
