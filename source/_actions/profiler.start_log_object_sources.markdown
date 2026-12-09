---
title: "开始记录对象来源"
action: profiler.start_log_object_sources
domain: profiler
description: "开始记录内存中对象的增长情况，并尝试找到它们的来源。"
related_actions:
  - profiler.stop_log_object_sources
  - profiler.start_log_objects
  - profiler.dump_log_objects
---

使用此动作开始记录内存中对象的增长情况，并尝试找到新对象的来源。它的主要用途是查找内存泄漏。

此动作类似于[开始记录对象](/home-assistant/actions/profiler.start_log_objects/)。**Profiler: Start logging object sources** 的 CPU 占用要高得多，因为它每次记录时都会尝试定位每个新对象的来源，最多检查 **Max objects** 数量的对象。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中开始记录对象来源：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Start logging object sources**。
6. 可选地，设置 **Scan interval** 和 **Max objects**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Scan interval:
  description: 记录对象的频率，单位为秒。默认为 30。
  required: false
Max objects:
  description: 要检查来源信息的新对象数量。默认为 5。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `profiler.start_log_object_sources`。一个基本示例如下：

{% example %}
action: |
  action: profiler.start_log_object_sources
  data:
    scan_interval: 60
    max_objects: 10
{% endexample %}

这会每 60 秒记录一次内存中对象的增长情况，并检查最多 10 个新对象的来源。

### YAML 中的选项

{% options_yaml %}
scan_interval:
  description: 记录对象的频率，单位为秒。默认为 30。
  required: false
  type: float
max_objects:
  description: 要检查来源信息的新对象数量，取值范围为 1 到 1024。默认为 5。
  required: false
  type: integer
{% endoptions_yaml %}

此动作不支持目标（target）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
