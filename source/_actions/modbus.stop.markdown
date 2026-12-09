---
title: "停止"
action: modbus.stop
domain: modbus
description: "停止 Modbus hub 并关闭其连接。"
related_actions:
  - modbus.reload
  - modbus.write_register
  - modbus.write_coil
---

**Modbus: 停止** 动作会停止一个 Modbus hub 并关闭其与硬件的连接。当您需要释放连接时可以使用它，例如在其他应用程序接管串口或网络连接之前。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Modbus: 停止**。
6. 输入您要停止的 hub 的名称。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。相反，您需要按名称选择 Modbus hub。

### 用户界面中的选项

{% options_ui %}
Hub:
  description: 要停止的 Modbus hub 的名称。默认为 `modbus_hub`。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `modbus.stop`。一个基本示例如下：

{% example %}
action: |
  action: modbus.stop
  data:
    hub: modbus_hub
{% endexample %}

这将停止名为 `modbus_hub` 的 hub。

### YAML 中的选项

{% options_yaml %}
hub:
  description: 要停止的 Modbus hub 的名称。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 要重新启动 hub，请使用 [重新加载](/home-assistant/actions/modbus.reload/) 动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
