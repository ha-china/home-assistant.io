---
title: 移除孤立条目
action: deconz.remove_orphaned_entries
domain: deconz
description: "清理 deCONZ 不再提供的设备和实体注册表条目。"
related_actions:
  - deconz.configure
  - deconz.device_refresh
---

使用此动作清理仍列在 Home Assistant 中但已不再由 deCONZ 提供的设备和{% term entities %}。这样可以在您移除硬件后，使您的设备和实体注册表与 deCONZ 保持同步。

{% important %}
只有拥有管理员权限的用户才能运行此动作。
{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **deCONZ: 移除孤立条目**。
6. 填写您想要使用的选项。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Bridge identifier:
  description: 每台 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `deconz.remove_orphaned_entries`。一个基本示例如下：

{% example %}
action: |
  action: deconz.remove_orphaned_entries
{% endexample %}

这会移除您主 deCONZ 网关上的孤立条目。

### YAML 中的选项

{% options_yaml %}
bridgeid:
  description: 每台 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 建议在重启 Home Assistant 后运行此动作，以便 deCONZ 集成正确镜像 deCONZ 提供的内容。
- 如果您未提供网桥标识符，并且运行了多个 deCONZ 集成，此动作将使用您的主 deCONZ 网关。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
