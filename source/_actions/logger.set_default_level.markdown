---
title: "设置记录器默认级别"
action: logger.set_default_level
domain: logger
description: "为没有显式级别的记录器设置默认日志级别。"
related_actions:
  - logger.set_level
---

使用此操作来设置默认日志级别。该级别适用于没有自己日志级别的集成。当您希望全面查看日志中更多或更少细节时，这非常方便，例如在排查问题时将所有内容提升到 debug 级别。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中设置默认日志级别：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 从动作列表中，搜索并选择 **Logger: Set logger default level**。
6. 设置您想要用作默认值的 **级别**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Level:
  description: "没有自己级别的集成所使用的默认严重性级别。可选值：debug、info、warning、error、fatal 或 critical。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `logger.set_default_level`。一个基本示例如下：

{% example %}
action: |
  action: logger.set_default_level
  data:
    level: info
{% endexample %}

### YAML 中的选项

{% options_yaml %}
level:
  description: "没有自己级别的集成所使用的默认严重性级别。可选值：debug、info、warning、error、fatal 或 critical。"
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 日志级别设置了会被记录的最低严重性。您会看到该级别以及每个更严重级别的消息，而较不严重的消息则被隐藏。从最不严重到最严重，级别依次为 `debug`、`info`、`warning`、`error` 和 `critical`。`fatal` 是 `critical` 的另一个名称。例如，`info` 会记录 info、warning、error 和 critical 消息，但不会记录 debug 消息。更多详情，请参阅[日志级别](/home-assistant/integrations/logger/#log-levels)。
- 此级别仅适用于没有设置特定级别的集成。要为一个或多个特定集成设置级别，请使用[设置记录器级别](/home-assistant/actions/logger.set_level/)操作。
- 当您重启 Home Assistant 时，默认级别会重置，除非您在配置中设置了默认值。

{% include actions/stuck.md %}

{% include actions/related.md %}
