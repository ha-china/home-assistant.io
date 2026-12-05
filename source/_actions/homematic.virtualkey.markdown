---
title: "虚拟按键"
action: homematic.virtualkey
domain: homematic
description: "模拟在 Homematic 设备或虚拟遥控器上按键。"
related_actions:
  - homematic.set_device_value
  - homematic.set_variable_value
  - homematic.put_paramset
  - homematic.reconnect
  - homematic.set_install_mode
---

使用此动作可以在 CCU 或 Homegear 上通过虚拟按键或设备按键模拟按键操作或其他有效动作。它非常适合用于按下设备上的按钮，例如 BidCoS-RF 虚拟遥控器或 KeyMatic 锁。

{% include actions/ui_header.md %}

要从自动化或脚本中模拟按键操作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Homematic: Virtual key**。
6. 输入 **Address**、**Channel** 和 **Param**，以及可选的 **Interface**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Address:
  description: "Homematic 设备的地址，虚拟遥控器则为 BidCoS-RF。"
  required: true
Channel:
  description: "要发送按键操作的通道。"
  required: true
Param:
  description: "要发送的事件，例如 PRESS_LONG 或 PRESS_SHORT。"
  required: true
Interface:
  description: "配置中接口的名称。仅当您有多个接口时才需要。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `homematic.virtualkey`：

{% example %}
action: |
  action: homematic.virtualkey
  data:
    address: "BidCoS-RF"
    channel: 1
    param: PRESS_LONG
{% endexample %}

要打开 KeyMatic 锁：

{% example %}
action: |
  action: homematic.virtualkey
  data:
    address: "LEQ1234567"
    channel: 1
    param: OPEN
{% endexample %}

### YAML 中的选项

{% options_yaml %}
address:
  description: "Homematic 设备的地址，虚拟遥控器则为 BidCoS-RF。"
  required: true
  type: string
channel:
  description: "要发送按键操作的通道。"
  required: true
  type: integer
param:
  description: "要发送的事件，例如 PRESS_LONG 或 PRESS_SHORT。"
  required: true
  type: string
interface:
  description: "配置中接口的名称。仅当您有多个接口时才需要。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
