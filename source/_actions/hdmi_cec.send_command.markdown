---
title: "发送命令"
action: hdmi_cec.send_command
domain: hdmi_cec
description: "向 HDMI-CEC 总线发送一条原始 CEC 命令。"
related_actions:
  - hdmi_cec.power_on
  - hdmi_cec.standby
  - hdmi_cec.select_device
  - hdmi_cec.update
  - hdmi_cec.volume
---

**HDMI-CEC: 发送命令**动作会向 HDMI-CEC 总线发送一条原始 CEC 命令。它为其他动作无法覆盖的情况提供了直接控制能力，让你可以通过源地址、目标地址和命令字节来构造命令，或者直接传入完整的原始命令字符串。

这适用于你确切知道自己需要哪条 CEC 命令的情况。如果你只是想打开或关闭设备、切换输入源或调节音量，使用其他 HDMI-CEC 动作会更简单。

{% include actions/ui_header.md %}

要从自动化或脚本中发送一条原始 CEC 命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HDMI-CEC: 发送命令**。
6. 填写所需的命令字段，或者提供完整的 **Raw** 命令。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Source:
  description: 命令的源地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
Destination:
  description: 命令的目标地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
Command:
  description: 命令本身。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
Raw:
  description: 格式为 `00:00:00:00` 的完整原始 CEC 命令。设置后，其他字段将被忽略。
  required: false
Att:
  description: 命令的可选附加参数。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `hdmi_cec.send_command`。一个基本示例如下：

{% example %}
action: |
  action: hdmi_cec.send_command
  data:
    raw: "1f:82:10:00"
{% endexample %}

这会将该原始 CEC 命令发送到总线上。

### YAML 中的选项

{% options_yaml %}
src:
  description: >
    命令的源地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
  type: string
dst:
  description: >
    命令的目标地址。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
  type: string
cmd:
  description: >
    命令本身。十进制数字或十六进制表示的字符串，例如 `0x10`。
  required: false
  type: string
raw:
  description: >
    格式为 `00:00:00:00` 的完整原始 CEC 命令，其中前两位数字是源地址和目标地址，
    第二个字节是命令，其余字节为命令参数。设置后，其他字段将被忽略。
  required: false
  type: string
att:
  description: >
    命令的可选附加参数。
  required: false
  type: map
{% endoptions_yaml %}

## 了解更多

- 格式为 `00:00:00:00` 的原始命令将源地址和目标地址打包在第一个字节中，命令在第二个字节中，参数则位于其后的字节中。当你提供 **Raw** 命令时，单独的源地址、目标地址和命令字段将被忽略。
- 要确定正确的命令字节，[CEC-o-matic](https://www.cec-o-matic.com/) 工具是一个有用的参考。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
