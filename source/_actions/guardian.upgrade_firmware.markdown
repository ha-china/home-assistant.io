---
title: "升级固件"
action: guardian.upgrade_firmware
domain: guardian
description: "升级设备固件。"
related_actions:
  - guardian.pair_sensor
  - guardian.unpair_sensor
---

**Elexa Guardian: 升级固件** 动作用于升级 Guardian 阀门控制器的固件。

默认情况下，阀门控制器会升级到 Guardian 发布的最新固件。如果需要安装特定的固件镜像，可以将该动作指向自定义的 URL、端口和文件名。

{% include actions/ui_header.md %}

要从自动化或脚本中升级固件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elexa Guardian: 升级固件**。
6. 选择要升级的 **阀门控制器**。可选地，输入自定义的 **URL**、**端口** 和 **文件名**。
7. 选择 **保存**。
此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。您需要通过 **阀门控制器** 选项来选择阀门控制器。
### 用户界面中的选项

{% options_ui %}
Valve controller:
  description: 要升级的阀门控制器。
  required: true
URL:
  description: 托管固件镜像的服务器的 URL。如果未提供，则使用 Guardian 的最新固件。
  required: false
Port:
  description: 托管固件镜像的服务器上的端口。
  required: false
Filename:
  description: 服务器上固件镜像的文件名。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `guardian.upgrade_firmware`。一个基本示例如下：

{% example %}
action: |
  action: guardian.upgrade_firmware
  data:
    device_id: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
{% endexample %}

这会将所选阀门控制器升级到 Guardian 的最新固件。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要升级的阀门控制器设备的 ID。
  required: true
  type: string
url:
  description: >
    托管固件镜像的服务器的 URL。如果未提供，则使用
    Guardian 的最新固件。
  required: false
  type: string
port:
  description: >
    托管固件镜像的服务器上的端口。
  required: false
  type: integer
filename:
  description: >
    服务器上固件镜像的文件名。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
