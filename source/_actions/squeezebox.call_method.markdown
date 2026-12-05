---
title: 调用方法
action: squeezebox.call_method
domain: squeezebox
description: "在 Lyrion Music Server 上调用自定义的 Squeezebox JSON-RPC API 命令。"
related_actions:
  - squeezebox.call_query
---

使用此动作在 Squeezebox JSON-RPC API 上调用自定义命令。这使您能够使用 Home Assistant 中没有专属动作的 Squeezebox 功能，从而将几乎任何 Squeezebox 命令接入自动化或脚本。

您可以在 API 文档中找到可用命令，地址为 `http://HOST:PORT/html/docs/cli-api.html?player=`，其中 `HOST` 和 `PORT` 是您的 Lyrion Music Server 的主机名和端口。

{% include actions/ui_header.md %}

要从自动化或脚本中调用方法：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要在其上运行命令的 Squeezebox 播放器。
6. 在该目标显示的动作中，在 **Squeezebox (Lyrion Music Server)** 下，选择 **Call method**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Command:
  description: 要传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
Parameters:
  description: 要传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `squeezebox.call_method`。一个基本示例如下：

{% example %}
action: |
  action: squeezebox.call_method
  target:
    entity_id: media_player.squeezebox_radio
  data:
    command: mixer
    parameters:
      - muting
{% endexample %}

这会通过调用带有 `muting` 参数的 `mixer` 命令来切换播放器的静音状态。

### YAML 中的选项

{% options_yaml %}
command:
  description: 要传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
  required: true
  type: string
parameters:
  description: 要传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。
  required: false
  type: list
{% endoptions_yaml %}

## 了解更多

- 在可视化编辑器中，每个参数前必须加上一个连字符和一个空格，以便正确填充列表。
- 当参数是增量或减量时，请将值放在引号中。例如，要将音量提高百分之五，请使用带有 `volume` 和 `"+5"` 参数的 `mixer` 命令。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
