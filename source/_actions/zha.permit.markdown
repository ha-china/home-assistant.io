---
title: "允许入网"
action: zha.permit
domain: zha
description: "打开 ZHA Zigbee 网络，以便新设备加入。"
related_actions:
  - zha.remove
---

使用此动作在短时间内打开您的 Zigbee 网络，以便新设备加入。大多数情况下，您通过 UI 中的**添加设备**流程添加设备，但当您想通过自动化或脚本打开网络时（例如按下按钮时），此动作非常实用。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中打开网络以允许设备加入：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Permit**。
6. 可选：设置网络保持开放的时间以及入网详情。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 网络保持开放以允许设备加入的时长（以秒为单位）。默认为 60 秒。
  required: false
IEEE:
  description: 现有路由器设备的 IEEE 地址，新设备应通过该设备加入。当您希望设备通过特定路由器加入时非常有用。
  required: false
Source IEEE:
  description: 加入设备的 IEEE 地址。需与安装码一起使用。
  required: false
Install code:
  description: 加入设备的安装码。需与源 IEEE 地址一起使用。
  required: false
QR code:
  description: 同时包含加入设备的 IEEE 地址和安装码的二维码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zha.permit`。一个基本示例如下：

{% example %}
action: |
  action: zha.permit
  data:
    duration: 120
{% endexample %}

这将打开网络 120 秒，允许新设备加入。

### YAML 中的选项

{% options_yaml %}
duration:
  description: 网络保持开放以允许设备加入的时长（以秒为单位）。默认为 60 秒。
  required: false
  type: integer
ieee:
  description: 现有路由器设备的 IEEE 地址，新设备应通过该设备加入。
  required: false
  type: string
source_ieee:
  description: 加入设备的 IEEE 地址。需与安装码一起使用。
  required: false
  type: string
install_code:
  description: 加入设备的安装码。需与源 IEEE 地址一起使用。
  required: false
  type: string
qr_code:
  description: 同时包含加入设备的 IEEE 地址和安装码的二维码。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 要加入使用安装码的设备，请提供二维码，或同时提供源 IEEE 地址和安装码。
- Aqara、Bosch、Consciot 和 Embrighten 支持二维码安装码。
- 对于日常设备配对，UI 中的**添加设备**流程是更简便的方式。

{% include actions/stuck.md %}

{% include actions/related.md %}
