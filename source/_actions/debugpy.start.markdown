---
title: "启动"
action: debugpy.start
domain: debugpy
description: "在运行时注入并启动远程 Python 调试器。"
---

**远程 Python 调试器：启动**动作会在 Home Assistant 运行时注入并启动远程 Python 调试器。

它适用于您在加载[远程 Python 调试器](/home-assistant/integrations/debugpy/)集成时将 `start` 选项设置为 `false` 的情况。此时调试器不会干扰系统运行，直到您需要它时，通过此动作即可启用它而无需重启。这样，在您想要连接调试器之前，系统的性能和内存开销都不会受到调试器的影响。

{% important %}
只有拥有管理员权限的用户才能运行此动作。
{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **远程 Python 调试器：启动**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `debugpy.start`：

{% example %}
action: |
  action: debugpy.start
{% endexample %}

这将使用您集成配置中的主机和端口来注入并启动调试器。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 相关信息

- 调试器一旦启动，就没有可以再次停止它的动作。要停止它，请重启 Home Assistant。
- 调试器监听的主机和端口来自[集成配置](/home-assistant/integrations/debugpy/)，而不是来自此动作。
- 任何能够访问调试器端口的人都可以在您的 Home Assistant 实例上运行代码，因此请只在您信任的网络上启动它。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
