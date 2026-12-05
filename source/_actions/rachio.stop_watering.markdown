---
title: "停止浇水"
action: rachio.stop_watering
domain: rachio
description: "停止任何正在运行的分区或计划。"
related_actions:
  - rachio.start_watering
  - rachio.pause_watering
  - rachio.resume_watering
---

使用此动作可停止任何正在运行的分区或计划。

{% include actions/ui_header.md %}

要从自动化或脚本中停止浇水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Rachio: Stop watering**。
6. 可选：输入要停止的 **Devices**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Devices:
  description: 要停止的控制器名称。留空时默认为账户上的所有控制器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rachio.stop_watering`。一个基本示例如下：

{% example %}
action: |
  action: rachio.stop_watering
  data:
    devices: "Main House"
{% endexample %}

这将停止 Main House 控制器。

### YAML 中的选项

{% options_yaml %}
devices:
  description: >
    要停止的控制器名称。留空时默认为账户上的所有控制器。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
