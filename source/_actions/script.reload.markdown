---
title: "重新加载脚本"
action: script.reload
domain: script
description: "重新加载所有可用的脚本。"
related_actions:
  - script.turn_on
  - script.turn_off
---

使用此操作可以重新加载你的脚本，而无需重启 Home Assistant。在 YAML 中修改脚本后运行此操作，更改即可立即生效。

在 UI 中创建或编辑的脚本会在保存时自动重新加载，因此这些脚本无需使用此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载脚本：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们会在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Script: Reload scripts**。
6. 选择 **Save**。

此操作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `script.reload`。一个基本示例如下：

{% example %}
action: |
  action: script.reload
{% endexample %}

这会重新加载你的所有脚本。

## 相关信息

- 重新加载会移除你已从配置中删除的脚本，并添加你新添加的脚本。
- 只有你更改或删除的脚本会被重新加载。如果其中某个脚本正在运行，它将停止。未更改的脚本会继续运行。
- 要一步重新加载所有内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
