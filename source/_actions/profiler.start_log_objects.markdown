---
title: "开始记录对象"
action: profiler.start_log_objects
domain: profiler
description: "开始记录内存中对象的增长情况。"
related_actions:
  - profiler.stop_log_objects
  - profiler.start_log_object_sources
  - profiler.dump_log_objects
---

使用此动作开始记录内存中对象的增长情况。它的主要用途是查找内存泄漏。您可以长时间运行它以发现缓慢的泄漏。若要查找快速的泄漏，则更推荐使用[开始记录对象来源](/home-assistant/actions/profiler.start_log_object_sources/)，尽管它会消耗更多的 CPU 资源。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中开始记录对象：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Start logging objects**。
6. 可选：设置 **Scan interval**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Scan interval:
  description: 记录对象的频率，单位为秒。默认为 30。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `profiler.start_log_objects`。一个基本示例如下：

{% example %}
action: |
  action: profiler.start_log_objects
  data:
    scan_interval: 60
{% endexample %}

这将每 60 秒记录一次内存中对象的增长情况。

### YAML 中的选项

{% options_yaml %}
scan_interval:
  description: 记录对象的频率，单位为秒。默认为 30。
  required: false
  type: float
{% endoptions_yaml %}

此动作不支持目标。

## 了解更多

有关此数据记录的格式，请参阅 [`growth()` 的相关文档](https://mg.pov.lt/objgraph/objgraph.html#objgraph.growth)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
