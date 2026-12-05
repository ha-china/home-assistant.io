---
title: "自定义清扫"
action: neato.custom_cleaning
domain: neato
description: "在 Neato Botvac 上启动一次自定义清扫。"
---

使用此动作（action）可以在自动化或脚本中启动 Neato Botvac 的自定义清扫。您可以设置与 Neato 应用中相同的选项，例如清扫模式、导航模式、地图使用以及要清扫的特定区域。

{% include actions/ui_header.md %}

要从自动化或脚本启动自定义清扫：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要启动的 Neato Botvac。
6. 在该目标显示的动作中，在 **Neato Botvac** 下，选择 **Custom cleaning**。
7. 可选：设置 **Mode**、**Navigation**、**Category** 和 **Zone** 选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Mode:
  description: "清扫模式：`1` 为节能（eco），`2` 为强力（turbo）。默认为强力。"
  required: false
Navigation:
  description: "导航模式：`1` 为正常（normal），`2` 为额外呵护（extra care），`3` 为深度（deep）。默认为正常。深度清扫仅在 Botvac D7 上受支持。"
  required: false
Category:
  description: "是否使用持久化地图进行清扫（即禁行线）：`2` 为不使用地图，`4` 为使用地图。默认使用地图，如果未找到地图则回退为不使用地图。"
  required: false
Zone:
  description: 要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `neato.custom_cleaning`。一个基本示例如下：

{% example %}
action: |
  action: neato.custom_cleaning
  target:
    entity_id: vacuum.neato
  data:
    mode: 2
    navigation: 1
{% endexample %}

这将以正常导航启动一次强力清扫。

### YAML 中的选项

{% options_yaml %}
mode:
  description: "清扫模式：`1` 为节能（eco），`2` 为强力（turbo）。"
  required: false
  type: integer
  default: 2
navigation:
  description: "导航模式：`1` 为正常（normal），`2` 为额外呵护（extra care），`3` 为深度（deep）。深度清扫仅在 Botvac D7 上受支持。"
  required: false
  type: integer
  default: 1
category:
  description: "是否使用持久化地图进行清扫（即禁行线）：`2` 为不使用地图，`4` 为使用地图。如果未找到地图则回退为不使用地图。"
  required: false
  type: integer
  default: 4
zone:
  description: 要清扫的区域的名称，与 Neato 应用中设置的名称一致。默认清扫整个房屋。仅在 Botvac D7 上受支持。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="vacuum" %}

## 须知

- 并非所有 Botvac 型号都支持所有选项。只有 Neato Botvac D7 支持 `zone` 选项和深度导航。
- 在 Neato 应用中为您的区域使用唯一的名称，以避免启动错误的区域。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
