---
title: PTZ 控制
action: amcrest.ptz_control
domain: amcrest
description: "对支持 PTZ 的 Amcrest 或 Dahua 摄像头进行平移、俯仰或变焦。"
related_actions:
  - amcrest.goto_preset
  - amcrest.start_tour
  - amcrest.stop_tour
---

通过此动作，您可以对 Amcrest 或 Dahua 摄像头进行平移、俯仰或变焦，前提是摄像头支持 <abbr title="pan, tilt, and zoom">PTZ</abbr>（平移、俯仰和变焦）。

{% include actions/ui_header.md %}

前提条件：您必须在 {% term "`configuration.yaml`" %} 文件中至少配置了一个使用内置 [Amcrest](/home-assistant/integrations/amcrest/) 集成的摄像头。

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: PTZ control**。
6. 在 **实体** 中，选择您要控制的摄像头。
7. 在 **移动** 字段中，选择您希望摄像头移动的方向。
8. 可选：设置 **移动时间** 以控制移动持续的时间。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Movement:
  description: "移动的方向。可以是 `zoom_in`、`zoom_out`、`up`、`down`、`left`、`right`、`right_up`、`right_down`、`left_up` 或 `left_down` 之一。"
Travel time:
  description: 移动持续的时间，以小数秒为单位，范围为 0 到 1。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.ptz_control`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.ptz_control
  target:
    entity_id: camera.driveway
  data:
    movement: up
{% endexample %}

这会将 `camera.driveway` 摄像头向上平移。

### YAML 中的选项

{% options_yaml %}
movement:
  description: "移动的方向。可以是 `zoom_in`、`zoom_out`、`up`、`down`、`left`、`right`、`right_up`、`right_down`、`left_up` 或 `left_down` 之一。"
  required: true
  type: string
travel_time:
  description: 移动持续的时间，以小数秒为单位，范围为 0 到 1。
  required: false
  default: 0.2
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在 UI 中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

## 了解更多

- 只有当您的 {% term "`configuration.yaml`" %} 文件中至少配置了一个使用内置 [Amcrest](/home-assistant/integrations/amcrest/) 集成的摄像头时，**Amcrest: PTZ control** 才会出现在 UI 中。
- 如果您通过其他集成（例如 [ONVIF](/home-assistant/integrations/onvif/) 或第三方自定义集成）添加了 Amcrest 或 Dahua 摄像头，则 **Amcrest: PTZ control** 不可用。请改用该集成提供的 PTZ 动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
