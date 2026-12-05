---
title: "请求摄像头图像"
action: prosegur.request_image
domain: prosegur
description: "向 Prosegur 云服务请求摄像头的新图像。"
---

使用此动作让 Prosegur 云服务从您的某台 Prosegur 摄像头请求一张新图像，例如在自动化运行时拍摄一张新照片。

{% include actions/ui_header.md %}

要在自动化或脚本中请求图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要从中获取新图像的 Prosegur 摄像头。
6. 在该目标显示的动作中，在 **Prosegur Alarm** 下，选择 **请求摄像头图像**。
7. 选择 **保存**。

### UI 中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `prosegur.request_image`。基本示例如下：

{% example %}
action: |
  action: prosegur.request_image
  target:
    entity_id: camera.prosegur
{% endexample %}

这会从 `camera.prosegur` 请求一张新图像。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="camera" %}

## 注意事项

- 此动作仅适用于 Prosegur 摄像头实体。
- 请谨慎使用此动作。Prosegur 往往会在较长时间内限制图像请求，这可能导致此集成和 Prosegur 移动应用中出现错误。

{% include actions/try_it.md %}

{% include actions/stuck.md %}
