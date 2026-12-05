---
title: 开始巡航
action: amcrest.start_tour
domain: amcrest
description: "在 Amcrest 或 Dahua 摄像头上启动云台、俯仰和变焦巡航。"
related_actions:
  - amcrest.stop_tour
  - amcrest.ptz_control
  - amcrest.goto_preset
---

通过此动作，您可以在 Amcrest 或 Dahua 摄像头上启动 <abbr title="pan, tilt, and zoom">PTZ</abbr>（云台、俯仰和变焦）巡航功能。在巡航过程中，摄像头会在其已配置的预置位之间移动。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: Start tour**。
6. 在 **实体** 中，选择您要控制的摄像头。
7. 选择 **保存**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.start_tour`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.start_tour
  target:
    entity_id: camera.driveway
{% endexample %}

这将在 `camera.driveway` 摄像头上启动巡航功能。

此动作没有其他选项。

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在 UI 中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
