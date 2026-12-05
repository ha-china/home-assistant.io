---
title: "打印 IM All-Link 数据库"
action: insteon.print_im_all_link_database
domain: insteon
description: "打印 Insteon 调制解调器的 All-Link 数据库。"
related_actions:
  - insteon.load_all_link_database
  - insteon.print_all_link_database
---

**Insteon: 打印 IM All-Link 数据库** 动作会将 Insteon 调制解调器（IM）的 All-Link 数据库（ALDB）打印到 Home Assistant 日志中。

当你想要查看调制解调器本身存储了哪些链接时，这会很有用，例如排查你的 Insteon 网络是如何设置的。

{% include actions/ui_header.md %}

要从自动化或脚本中打印调制解调器 All-Link 数据库：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Insteon: 打印 IM All-Link 数据库**。
6. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `insteon.print_im_all_link_database`。一个基本示例如下所示：

{% example %}
action: |
  action: insteon.print_im_all_link_database
{% endexample %}

这会将调制解调器 All-Link 数据库打印到日志中。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
