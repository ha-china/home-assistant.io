---
title: "连接到打印机"
action: octoprint.printer_connect
domain: octoprint
description: "指示 OctoPrint 服务器连接到打印机。"
---

使用此动作让您的 OctoPrint 服务器连接到打印机。您可以让 OctoPrint 自动选择连接设置，也可以指定打印机配置文件、串口和波特率。

这在自动化中非常实用，例如在服务器重启后自动重新连接到打印机，使其无需手动操作即可开始打印。

{% include actions/ui_header.md %}

要从自动化或脚本中连接到打印机：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **OctoPrint: 连接到打印机**。
6. 选择应该进行连接的 **服务器**。可选地，设置配置文件名称、串口和波特率。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Server:
  description: 应连接到打印机的 OctoPrint 服务器。
  required: true
Profile name:
  description: 用于连接的打印机配置文件。
  required: false
Serial port:
  description: 用于连接的端口名称。
  required: false
Baudrate:
  description: 用于连接的波特率。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `octoprint.printer_connect`。一个基本示例如下：

{% example %}
action: |
  action: octoprint.printer_connect
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

这会让所选的 OctoPrint 服务器使用自动连接设置连接到其打印机。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    应连接到打印机的 OctoPrint 服务器。
  required: true
  type: string
profile_name:
  description: >
    用于连接的打印机配置文件。
  required: false
  type: string
port:
  description: >
    用于连接的串口名称。
  required: false
  type: string
baudrate:
  description: >
    用于连接的波特率。可选值为 9600、19200、38400、57600、
    115200、230400 或 250000。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 当您将配置文件名称、串口和波特率留空时，OctoPrint 会使用其自动连接设置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：服务器重启后重新连接打印机

当 OctoPrint 服务器恢复在线时，让它连接到打印机，以便为下一次打印做好准备。

- **触发器**：状态改变
  - **实体**：Octoprint printing 传感器
  - **从**：不可用
- **动作**：OctoPrint: 连接到打印机

{% details "重启后重新连接的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reconnect OctoPrint to the printer"
  triggers:
    - trigger: state
      entity_id: binary_sensor.octoprint_printing
      from: "unavailable"
  actions:
    - action: octoprint.printer_connect
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
