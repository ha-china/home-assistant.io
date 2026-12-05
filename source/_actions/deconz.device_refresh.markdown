---
title: 设备刷新
action: deconz.device_refresh
domain: deconz
description: "从 deCONZ 刷新可用设备列表。"
related_actions:
  - deconz.configure
  - deconz.remove_orphaned_entries
---

使用此操作刷新 deCONZ 提供的设备列表。当添加新传感器时，deCONZ 会自动通知 Home Assistant，但某些其他设备类型不会自动发出信号。运行此操作可以在不重启 Home Assistant 的情况下获取这些设备。

{% important %}
只有拥有管理员权限的用户才能运行此操作。
{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此操作：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **deCONZ: 设备刷新**。
6. 填写您想要使用的选项。
7. 选择**保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Bridge identifier:
  description: 每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `deconz.device_refresh`。一个基本示例如下：

{% example %}
action: |
  action: deconz.device_refresh
{% endexample %}

这将刷新您主 deCONZ 网关上的可用设备。

### YAML 中的选项

{% options_yaml %}
bridgeid:
  description: 每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
  required: false
  type: string
{% endoptions_yaml %}

## 值得了解

- 如果您未提供网桥标识符，并且运行了多个 deCONZ 集成，则此操作将使用您的主 deCONZ 网关。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
