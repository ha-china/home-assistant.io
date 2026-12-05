---
title: "发送透明命令"
action: openterm_gw.send_transparent_command
domain: opentherm_gw
description: "通过透明接口向 OpenTherm Gateway 发送自定义命令。"
---

**OpenTherm Gateway: Send transparent command**（发送透明命令）动作通过透明接口直接向您的 OpenTherm Gateway 发送自定义[命令](https://otgw.tclcode.com/firmware.html)。

{% warning %}
不当使用此动作可能会影响您中央供暖系统的性能。
{% endwarning %}

{% include actions/ui_header.md %}

要从自动化或脚本中发送透明命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Send transparent command**。
6. 输入 **Gateway ID**、**Command** 和 **Argument**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，与配置期间指定的相同。
  required: true
Command:
  description: 要发送给 OpenTherm Gateway 的命令。
  required: true
Argument:
  description: 要发送给 OpenTherm Gateway 的命令的参数。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `opentherm_gw.send_transparent_command`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.send_transparent_command
  data:
    gateway_id: opentherm_gateway
    transp_cmd: SC
    transp_arg: "23:59"
{% endexample %}

这会向所选网关发送带有给定参数的 `SC` 命令。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，与配置期间指定的相同。
  required: true
  type: string
transp_cmd:
  description: >
    要发送给 OpenTherm Gateway 的命令。
  required: true
  type: string
transp_arg:
  description: >
    要发送给 OpenTherm Gateway 的命令的参数。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
