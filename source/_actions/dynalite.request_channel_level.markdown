---
title: "请求通道亮度"
action: dynalite.request_channel_level
domain: dynalite
description: "让 Dynalite 通道报告其当前亮度。"
related_actions:
  - dynalite.request_area_preset
---

使用此动作在 Dynalite 网络上发送命令，请求某个区域中的通道报告其当前亮度。

{% note %}
此动作不会返回亮度。它发送网络命令请求通道报告其亮度。当通道回报时，系统会捕获并处理该报告。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中请求通道亮度：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Philips Dynalite: Request channel level**。
6. 输入 **Area** 和 **Channel**，以及可选的 **Host**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要输入 Dynalite 区域和通道编号，而不是选择实体。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
  required: false
Area:
  description: 包含该通道的 Dynalite 区域。
  required: true
Channel:
  description: 要请求其亮度的通道。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `dynalite.request_channel_level`。一个基本示例如下：

{% example %}
action: |
  action: dynalite.request_channel_level
  data:
    area: 2
    channel: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
  required: false
  type: string
area:
  description: 包含该通道的 Dynalite 区域。
  required: true
  type: integer
channel:
  description: 要请求其亮度的通道。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
