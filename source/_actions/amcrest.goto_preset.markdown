---
title: 转到预置位
action: amcrest.goto_preset
domain: amcrest
description: "将 Amcrest 或 Dahua 摄像头移动到已配置的 PTZ 预置位。"
related_actions:
  - amcrest.ptz_control
  - amcrest.start_tour
  - amcrest.stop_tour
---

通过此动作，您可以将 Amcrest 或 Dahua 摄像头移动到摄像头中配置的 <abbr title="pan, tilt, and zoom">PTZ</abbr>（云台、俯仰和变焦）预置位之一。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Amcrest: Go to preset**。
6. 在 **Entity** 中，选择您要控制的摄像头。
7. 在 **Preset** 字段中，输入您要移动到的预置位编号。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Preset:
  description: 要移动到的预置位编号，从 1 开始。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.goto_preset`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.goto_preset
  target:
    entity_id: camera.driveway
  data:
    preset: 1
{% endexample %}

这会将 `camera.driveway` 摄像头移动到预置位 1。

### YAML 中的选项

{% options_yaml %}
preset:
  description: 要移动到的预置位编号，从 1 开始。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
