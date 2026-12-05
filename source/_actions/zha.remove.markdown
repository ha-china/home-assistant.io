---
title: "移除"
action: zha.remove
domain: zha
description: "从 ZHA Zigbee 网络中移除一个节点。"
related_actions:
  - zha.permit
---

使用此操作可以通过设备的 IEEE 地址将其从您的 Zigbee 网络中移除。您可以在 Home Assistant 中该设备的页面上找到 IEEE 地址。当您想从自动化（automation）或脚本（script）中移除设备，而不是通过用户界面操作时，此功能非常有用。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中移除设备：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Remove**。
6. 将 **IEEE** 设置为您要移除的设备的 IEEE 地址。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
IEEE:
  description: 要移除的设备的 IEEE 地址。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `zha.remove`。一个基本示例如下：

{% example %}
action: |
  action: zha.remove
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
ieee:
  description: 要移除的设备的 IEEE 地址。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 移除设备是不可逆的。要再次使用该设备，您需要将其重新配对到网络。

{% include actions/stuck.md %}

{% include actions/related.md %}
