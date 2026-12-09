---
title: "停止记录对象来源"
action: profiler.stop_log_object_sources
domain: profiler
description: "停止记录内存中带有来源的对象的增长。"
related_actions:
  - profiler.start_log_object_sources
  - profiler.start_log_objects
  - profiler.dump_log_objects
---

使用此动作可以停止记录内存中带有来源的对象的增长，该记录是通过[开始记录对象来源](/home-assistant/actions/profiler.start_log_object_sources/)启动的。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中停止记录对象来源：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Stop logging object sources**。
6. 选择 **Save**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.stop_log_object_sources`。一个基本示例如下：

{% example %}
action: |
  action: profiler.stop_log_object_sources
{% endexample %}

这将停止记录内存中带有来源的对象的增长。

此动作不支持目标。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
