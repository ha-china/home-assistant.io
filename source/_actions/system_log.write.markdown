---
title: "写入系统日志"
action: system_log.write
domain: system_log
description: "向 Home Assistant 系统日志写入自定义条目。"
related_actions:
  - system_log.clear
---

**系统日志：写入系统日志** 动作会向系统日志添加你自己的条目。这对于调试自动化非常方便：你可以记录某个步骤已经运行，或者以选定的严重级别记录一条消息，让它在日志中更加醒目。

{% include actions/ui_header.md %}

要从自动化或脚本写入系统日志：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **系统日志：写入系统日志**。
6. 输入 **消息**，并可选填写 **级别** 和 **记录器**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Message:
  description: 要写入日志的消息。
  required: true
Level:
  description: 记录消息时使用的严重级别。可为 debug、info、warning、error 或 critical 之一。默认为 error。
  required: false
Logger:
  description: 用于写入消息的记录器名称。默认为 homeassistant.components.system_log.external。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_log.write`。一个基本示例如下：

{% example %}
action: |
  action: system_log.write
  data:
    message: "Something went wrong"
    level: error
{% endexample %}

这会将消息 `Something went wrong` 以 error 级别写入日志。

### YAML 中的选项

{% options_yaml %}
message:
  description: >
    要写入日志的消息。
  required: true
  type: string
level:
  description: >
    记录消息时使用的严重级别。可为 debug、info、warning、
    error 或 critical 之一。
  required: false
  type: string
  default: error
logger:
  description: >
    用于写入消息的记录器名称。
  required: false
  type: string
  default: homeassistant.components.system_log.external
{% endoptions_yaml %}

{% include actions/try_it.md %}


{% include actions/stuck.md %}

{% include actions/related.md %}
