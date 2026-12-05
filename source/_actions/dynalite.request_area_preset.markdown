---
title: "请求区域预设"
action: dynalite.request_area_preset
domain: dynalite
description: "让 Dynalite 区域报告其当前选定的预设。"
related_actions:
  - dynalite.request_channel_level
---

使用此动作在 Dynalite 网络上发送命令，要求某个区域报告其当前选定的预设。通常使用通道 1，但某些安装中特定区域需要使用不同的通道。

{% note %}
此动作不会返回预设。它发送一条网络命令，要求区域报告其预设。当区域报告回来时，系统会捕获并处理该报告。
{% endnote %}

{% include actions/ui_header.md %}

要在自动化或脚本中请求区域预设：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Philips Dynalite: Request area preset**。
6. 输入 **Area**，以及可选的 **Host** 和 **Channel**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要输入 Dynalite 区域编号（以及可选的通道），而不是选择实体。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
  required: false
Area:
  description: 要请求预设的 Dynalite 区域。
  required: true
Channel:
  description: 要从中请求预设的通道。留空时，使用通道 1。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `dynalite.request_area_preset`。一个基本示例如下：

{% example %}
action: |
  action: dynalite.request_area_preset
  data:
    area: 2
{% endexample %}

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
  required: false
  type: string
area:
  description: 要请求预设的 Dynalite 区域。
  required: true
  type: integer
channel:
  description: >
    要从中请求预设的通道。留空时，使用通道 1。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
