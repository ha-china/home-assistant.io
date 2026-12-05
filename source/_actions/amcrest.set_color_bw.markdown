---
title: "设置颜色"
action: amcrest.set_color_bw
domain: amcrest
description: "设置 Amcrest 或 Dahua 摄像头的颜色模式。"
related_actions:
  - amcrest.enable_audio
  - amcrest.disable_audio
---

通过此动作，您可以设置 Amcrest 或 Dahua 摄像头的颜色模式。您可以在彩色、黑白之间切换，或让摄像头自动决定。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Amcrest: Set color**。
6. 在 **实体（entity）** 中，选择您要控制的摄像头。
7. 在 **颜色模式** 字段中，选择您想要的模式。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Color mode:
  description: "要设置的颜色模式。选择 `auto` 让摄像头自动决定，`color` 为彩色，或 `bw` 为黑白。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `amcrest.set_color_bw`。一个基本示例如下：

{% example %}
action: |
  action: amcrest.set_color_bw
  target:
    entity_id: camera.driveway
  data:
    color_bw: auto
{% endexample %}

这会将 `camera.driveway` 摄像头设置为自动颜色模式。

### YAML 中的选项

{% options_yaml %}
color_bw:
  description: "要设置的颜色模式。可选 `auto`、`color` 或 `bw` 之一。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" entity_type="Amcrest camera" %}

在用户界面中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个摄像头。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
