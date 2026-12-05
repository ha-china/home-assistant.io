---
title: "设置设备值"
action: homematic.set_device_value
domain: homematic
description: "使用设备的 setValue 方法手动控制 Homematic 设备。"
related_actions:
  - homematic.put_paramset
  - homematic.virtualkey
  - homematic.set_variable_value
  - homematic.reconnect
  - homematic.set_install_mode
---

使用此动作可手动控制设备，即使是 Home Assistant 中没有内置支持的设备也可以。它让你可以直接访问设备的 setValue 方法，当设备尚未受支持或仅部分实现时，这可以作为变通方法。

如果你有多个主机，可以通过将**接口**设置为你为它在配置中指定的名称，来选择承载特定设备的主机。

{% include actions/ui_header.md %}

要从自动化或脚本中设置设备值：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Homematic: 设置设备值**。
6. 输入 **地址**、**通道**、**参数** 和 **值**，以及可选的 **值类型** 和 **接口**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
地址:
  description: "Homematic 设备的地址，或虚拟遥控器的 BidCoS-RF。"
  required: true
通道:
  description: "要向其发送值的通道。"
  required: true
参数:
  description: "要设置的参数，例如 STATE 或 SET_TEMPERATURE。"
  required: true
值:
  description: "要设置的新值。"
  required: true
值类型:
  description: "要将值转换为的类型：boolean、dateTime.iso8601、double、int 或 string。"
接口:
  description: "配置中的接口名称。仅在你拥有多个接口时需要。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homematic.set_device_value`：

{% example %}
action: |
  action: homematic.set_device_value
  data:
    address: "LEQ1234567"
    channel: 4
    param: SET_TEMPERATURE
    value: 23.0
{% endexample %}

要设置恒温器的活动配置文件，请将值作为整数传递：

{% example %}
action: |
  action: homematic.set_device_value
  data:
    address: "LEQ1234567"
    channel: 1
    param: ACTIVE_PROFILE
    value: 1
    value_type: int
{% endexample %}

### YAML 中的选项

{% options_yaml %}
address:
  description: "Homematic 设备的地址，或虚拟遥控器的 BidCoS-RF。"
  required: true
  type: string
channel:
  description: "要向其发送值的通道。"
  required: true
  type: integer
param:
  description: "要设置的参数，例如 STATE 或 SET_TEMPERATURE。"
  required: true
  type: string
value:
  description: "要设置的新值。"
  required: true
  type: any
value_type:
  description: "要将值转换为的类型：boolean、dateTime.iso8601、double、int 或 string。"
  required: false
  type: string
interface:
  description: "配置中的接口名称。仅在你拥有多个接口时需要。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
