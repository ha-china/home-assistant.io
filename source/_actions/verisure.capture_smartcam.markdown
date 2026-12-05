---
title: "拍摄 SmartCam 图像"
action: verisure.capture_smartcam
domain: verisure
description: "从 Verisure SmartCam 拍摄一张新图像。"
related_actions:
  - verisure.enable_autolock
  - verisure.disable_autolock
---

使用此动作从 Verisure SmartCam 拍摄一张新图像。这在自动化中非常实用，例如在检测到移动时获取一张最新图像。

{% include actions/ui_header.md %}

要从自动化或脚本中拍摄图像：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Verisure: Capture SmartCam image**。
6. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要使用的 SmartCam。
7. 选择 **Save**。

### 界面中的选项

此动作在界面中没有额外的选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `verisure.capture_smartcam`。一个基本示例如下：

{% example %}
action: |
  action: verisure.capture_smartcam
  target:
    entity_id: camera.hallway
{% endexample %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
