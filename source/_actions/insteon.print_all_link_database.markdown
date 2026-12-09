---
title: "打印 All-Link 数据库"
action: insteon.print_all_link_database
domain: insteon
description: "打印设备的 All-Link 数据库。"
related_actions:
  - insteon.load_all_link_database
  - insteon.print_im_all_link_database
---

**Insteon：打印 All-Link 数据库**动作会将设备的 All-Link 数据库（ALDB）打印到 Home Assistant 日志中。这要求先将数据库加载到内存中。

当您想查看设备存储了哪些链接时，例如排查 Insteon 设备之间的链接关系，这会很有用。

要先将数据库加载到内存中，请使用[加载 All-Link 数据库](/home-assistant/actions/insteon.load_all_link_database/)动作。

{% include actions/ui_header.md %}

要从自动化或脚本中打印 All-Link 数据库：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们会运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Insteon：打印 All-Link 数据库**。
6. 选择要打印的**实体**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
实体:
  description: 要打印的设备。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `insteon.print_all_link_database`。一个基本示例如下：

{% example %}
action: |
  action: insteon.print_all_link_database
  data:
    entity_id: light.1a2b3c
{% endexample %}

这会将给定设备的 All-Link 数据库打印到日志中。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要打印的设备。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
