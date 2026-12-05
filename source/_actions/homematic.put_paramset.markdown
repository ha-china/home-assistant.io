---
title: "设置参数集（Put paramset）"
action: homematic.put_paramset
domain: homematic
description: "使用设备的 putParamset 方法手动更改 Homematic 设备的参数集。"
related_actions:
  - homematic.set_device_value
  - homematic.virtualkey
  - homematic.set_variable_value
  - homematic.reconnect
  - homematic.set_install_mode
---

使用此动作可手动更改设备的参数集，即使该设备在 Home Assistant 中没有内置支持也可以。它让你可以直接访问连接的 putParamset 方法，这对于更改壁挂式恒温器的周程序等设置非常有用。

对于 BidCoS-RF 设备，**RX 模式**控制配置数据发送到设备的方式：

- `BURST` 是默认值。发送配置数据时会唤醒每台设备，这会消耗所有设备的一些电量，但数据几乎会立即发送。
- `WAKEUP` 仅在设备报告更新值后才发送配置数据，这通常每三分钟发生一次。它不会唤醒每台设备，因此可以节省电量。

{% include actions/ui_header.md %}

要从自动化或脚本更改参数集：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Homematic: Put paramset**。
6. 输入 **接口**、**地址**、**参数集键** 和 **参数集**，以及可选的 **RX 模式**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
接口：
  description: "你配置中的接口名称。"
  required: true
地址：
  description: "Homematic 设备的地址。"
  required: true
参数集键：
  description: "要更改的参数集键，例如 MASTER。"
  required: true
参数集：
  description: "要设置的参数集值的映射。"
  required: true
RX 模式：
  description: "用于 BidCoS-RF 设备的接收模式：BURST 或 WAKEUP。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homematic.put_paramset`：

{% example %}
action: |
  action: homematic.put_paramset
  data:
    interface: wireless
    address: "LEQ1234567"
    paramset_key: MASTER
    paramset:
      WEEK_PROGRAM_POINTER: 1
{% endexample %}

要使用显式接收模式设置周程序（仅适用于 BidCoS-RF）：

{% example %}
action: |
  action: homematic.put_paramset
  data:
    interface: wireless
    address: "LEQ1234567"
    paramset_key: MASTER
    rx_mode: WAKEUP
    paramset:
      WEEK_PROGRAM_POINTER: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
interface:
  description: "你配置中的接口名称。"
  required: true
  type: string
address:
  description: "Homematic 设备的地址。"
  required: true
  type: string
paramset_key:
  description: "要更改的参数集键，例如 MASTER。"
  required: true
  type: string
paramset:
  description: "要设置的参数集值的映射。"
  required: true
  type: map
rx_mode:
  description: "用于 BidCoS-RF 设备的接收模式：BURST 或 WAKEUP。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
