---
title: "设置时钟"
action: opentherm_gw.set_clock
domain: opentherm_gw
description: "在已连接的恒温器上设置时钟和星期几。"
---

**OpenTherm Gateway: Set clock** 动作为您的 OpenTherm Gateway 提供时间和星期几。该值会在恒温器下一次请求日期或时间时转发给它。OpenTherm Gateway 无法准确记录时间，因此它只会保留此信息约 61 秒。

{% include actions/ui_header.md %}

要从自动化或脚本中设置时钟：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenTherm Gateway: Set clock**。
6. 输入 **Gateway ID**，然后可选地设置 **Date** 和 **Time**。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Gateway ID:
  description: OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
Date:
  description: 用于提取星期几的日期，格式为 `YYYY-MM-DD`。默认为今天。
  required: false
Time:
  description: 24 小时制的时间。默认为当前时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `opentherm_gw.set_clock`。一个基本示例如下：

{% example %}
action: |
  action: opentherm_gw.set_clock
  data:
    gateway_id: opentherm_gateway
    date: "2018-10-23"
    time: "19:34"
{% endexample %}

这会将恒温器时钟设置为给定的日期和时间。

### YAML 中的选项

{% options_yaml %}
gateway_id:
  description: >
    OpenTherm Gateway 的 ID，即配置期间指定的 ID。
  required: true
  type: string
date:
  description: >
    用于提取星期几的日期，格式为
    `YYYY-MM-DD`。默认为今天。
  required: false
  type: string
time:
  description: >
    24 小时制的时间。默认为当前时间。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
