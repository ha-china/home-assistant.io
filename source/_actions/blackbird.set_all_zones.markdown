---
title: "设置所有区域"
action: blackbird.set_all_zones
domain: blackbird
description: "一次性将 Blackbird 矩阵切换器上的每个区域都设置为相同的输入源。"
---

使用此动作可一步将 Monoprice Blackbird 矩阵切换器上的每个区域切换到相同的输入源。当你希望家中的所有电视都显示同一来源时，这会很方便，例如在所有地方播放同一路视频信号。

此动作始终会更新每个区域。你选择的任何实体或目标都会被忽略，因此无需选择特定区域。

{% include actions/ui_header.md %}

要从自动化或脚本将所有区域设置为相同来源：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Monoprice Blackbird Matrix Switch: Set all zones**。
6. 在 **源** 字段中，输入要激活的源名称。这是你在配置中定义的源名称之一。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，即使系统提示你选择实体，该动作也始终会更新每个区域。

### UI 中的选项

{% options_ui %}
Source:
  description: 要将所有区域切换到的源名称。必须与你在配置中定义的某个源名称匹配。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `blackbird.set_all_zones`。一个基本示例如下所示：

{% example %}
action: |
  action: blackbird.set_all_zones
  data:
    source: BluRay
{% endexample %}

这会将每个区域切换到名为 `BluRay` 的源。

### YAML 中的选项

{% options_yaml %}
source:
  description: >
    要将所有区域切换到的源名称。必须与你在配置中定义的
    某个源名称匹配。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
