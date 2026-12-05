---
title: "拍摄图像"
action: abode.capture_image
domain: abode
description: "请求 Abode 摄像头拍摄一张新的静态图像。"
related_actions:
  - abode.change_setting
  - abode.trigger_automation
---

**Abode: 拍摄图像**动作会请求 Abode 摄像头拍摄一张新的静态图像。

当您希望通过自动化或脚本获取最新图像时，这个功能非常实用，例如在门打开时。

{% include actions/ui_header.md %}

要通过自动化或脚本拍摄图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Abode: 拍摄图像**。
6. 选择要请求图像的**实体**。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要请求图像的一个或多个 Abode 摄像头。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `abode.capture_image`。一个基本示例如下：

{% example %}
action: |
  action: abode.capture_image
  data:
    entity_id: camera.front_door
{% endexample %}

这会请求 `camera.front_door` 拍摄一张新的静态图像。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要请求图像的 Abode 摄像头的实体 ID 或实体 ID 列表。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 当图像拍摄完成时，会触发一个 `abode_capture` 事件，您可以将其用作其他自动化的触发器。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
