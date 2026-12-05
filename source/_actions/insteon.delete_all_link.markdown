---
title: "删除 All-Link"
action: insteon.delete_all_link
domain: insteon
description: "从 Insteon 调制解调器和设备中删除一条 All-Link 记录。"
related_actions:
  - insteon.add_all_link
  - insteon.add_default_links
---

**Insteon: Delete All-Link** 动作会指示 Insteon 调制解调器（IM）从其自身的 All-Link 数据库以及设备中删除一条 All-Link 记录。

当您想将设备与调制解调器解除关联时，此操作非常有用，例如在移除设备或清理不再需要的链接时。

启动此动作后，请按下相应设备上的 SET 按钮以完成该过程。

{% include actions/ui_header.md %}

要从自动化或脚本中删除 All-Link：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Insteon: Delete All-Link**。
6. 输入要删除的 **Group** 编号。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

{% options_ui %}
Group:
  description: All-Link 组编号。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `insteon.delete_all_link`。一个基本示例如下：

{% example %}
action: |
  action: insteon.delete_all_link
  data:
    group: 1
{% endexample %}

这将删除组 1 的 All-Link 记录。

### YAML 中的选项

{% options_yaml %}
group:
  description: >
    All-Link 组编号。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
