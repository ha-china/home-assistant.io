---
title: "记录 LRU 统计信息"
action: profiler.lru_stats
domain: profiler
description: "记录 LRU 缓存的统计信息。"
related_actions:
  - profiler.memory
  - profiler.start_log_objects
  - profiler.dump_log_objects
---

使用此动作记录来自 [`lru_cache`](https://docs.python.org/3/library/functools.html#functools.lru_cache) 和 [`lru-dict`](https://pypi.org/project/lru-dict/) 的统计信息。这有助于您调优 Home Assistant 并定位内存泄漏。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中记录 LRU 统计信息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Log LRU stats**。
6. 选择 **Save**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.lru_stats`。一个基本示例如下：

{% example %}
action: |
  action: profiler.lru_stats
{% endexample %}

这将记录 LRU 缓存的统计信息。

此动作不支持目标（target）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
