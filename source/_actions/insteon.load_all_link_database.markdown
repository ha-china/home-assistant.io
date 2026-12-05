---
title: "加载 All-Link 数据库"
action: insteon.load_all_link_database
domain: insteon
description: "将设备的 All-Link 数据库加载到内存中。"
related_actions:
  - insteon.print_all_link_database
  - insteon.print_im_all_link_database
---

**Insteon: Load All-Link database** 动作会将设备的 All-Link 数据库（ALDB）加载到内存中，以便 Home Assistant 可以读取存储在该设备上的链接。

当您想要检查或处理设备上的链接时，此操作非常有用，例如在打印数据库之前，或排查设备之间的链接方式时。

{% caution %}
加载设备的 All-Link 数据库非常耗时，且结果可能不一致。可能需要很长时间，并且可能需要重复操作才能获取所有记录。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中加载 All-Link 数据库：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Insteon: Load All-Link database**。
6. 输入要加载的 **Entity**。可选地，打开 **Reload** 以清除并重新加载所有记录。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 要加载的设备。使用 `all` 可加载所有设备的数据库。
  required: true
Reload:
  description: 如果开启，所有当前记录将从内存中清除（这不会影响设备本身）并重新加载。否则，将保留现有记录，仅添加缺失的记录。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `insteon.load_all_link_database`。一个基本示例如下：

{% example %}
action: |
  action: insteon.load_all_link_database
  data:
    entity_id: light.1a2b3c
{% endexample %}

这会将指定设备的 All-Link 数据库加载到内存中。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要加载的设备。使用 `all` 可加载所有设备的数据库。
  required: true
  type: string
reload:
  description: >
    如果设置为 `true`，所有当前记录将从内存中清除（这不会
    影响设备本身）并重新加载。否则，将保留现有记录，
    仅添加缺失的记录。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
