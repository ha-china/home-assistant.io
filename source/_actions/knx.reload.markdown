---
title: "重新加载"
action: knx.reload
domain: knx
description: "重新加载 KNX 集成，包括其 YAML 配置。"
related_actions:
  - homeassistant.reload_all
---

使用此操作可以在不重启 Home Assistant 的情况下重新加载 [KNX 集成](/home-assistant/integrations/knx/)。它会重新读取 YAML 配置中的 `knx:` 部分，因此在 YAML 中更改了 KNX 实体或 exposure 后运行此操作，可以让更改立即生效。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此操作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **KNX: Reload**。
6. 选择 **保存**。

此操作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `knx.reload`：

{% example %}
action: |
  action: knx.reload
{% endexample %}

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 整个集成都会重新加载，而不仅仅是 YAML 部分。Home Assistant 会关闭与您的 KNX 总线的连接，然后重新打开，并重新设置所有 KNX 实体，包括您在 KNX 面板中创建的实体。它们会短暂不可用。
- 您也可以从 {% my tools_yaml title="**设置** > **工具** > **YAML**" %} 重新加载 KNX，在那里您可以先检查您的配置。
- 重新加载完成后，Home Assistant 会触发 `event_knx_reloaded` 事件。
- 要一步重新加载所有内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)。它也会重新加载 KNX，但前提是您的配置没有错误。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
