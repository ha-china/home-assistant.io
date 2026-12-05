---
title: "设置安装模式"
action: homematic.set_install_mode
domain: homematic
description: "将 Homematic XML-RPC 接口设置为安装模式。"
related_actions:
  - homematic.virtualkey
  - homematic.set_device_value
  - homematic.set_variable_value
  - homematic.put_paramset
  - homematic.reconnect
---

使用此动作将 XML-RPC 接口设置为安装模式，以便配对或学习新设备。

{% include actions/ui_header.md %}

要从自动化或脚本中设置安装模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Homematic: Set install mode**。
6. 输入 **接口**，以及可选的 **模式**、**时间** 和 **地址**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### UI 中的选项

{% options_ui %}
Interface:
  description: "要设置为安装模式的接口。"
  required: true
Mode:
  description: "安装模式：1 为普通模式，2 为移除现有的旧链接。"
Time:
  description: "保持安装模式的时长，单位为秒。"
Address:
  description: "要学习的 Homematic 设备或 BidCoS-RF 的地址。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `homematic.set_install_mode`：

{% example %}
action: |
  action: homematic.set_install_mode
  data:
    interface: wireless
    time: 120
{% endexample %}

### YAML 中的选项

{% options_yaml %}
interface:
  description: "要设置为安装模式的接口。"
  required: true
  type: string
mode:
  description: "安装模式：1 为普通模式，2 为移除现有的旧链接。"
  required: false
  type: integer
  default: 1
time:
  description: "保持安装模式的时长，单位为秒。"
  required: false
  type: integer
  default: 60
address:
  description: "要学习的 Homematic 设备或 BidCoS-RF 的地址。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
