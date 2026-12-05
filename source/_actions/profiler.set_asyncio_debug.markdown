---
title: "设置 asyncio 调试"
action: profiler.set_asyncio_debug
domain: profiler
description: "启用或禁用 asyncio 调试模式。"
related_actions:
  - profiler.log_current_tasks
  - profiler.log_event_loop_scheduled
  - profiler.log_thread_frames
---

使用此动作来启用或禁用 asyncio 调试模式。启用后，`asyncio` 将在[调试模式](https://docs.python.org/3/library/asyncio-dev.html#debug-mode)下运行。这可以帮助你找出阻塞事件循环的集成（integration）。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 asyncio 调试模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Profiler: Set asyncio debug**。
6. 打开或关闭 **已启用**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Enabled:
  description: 打开以启用 asyncio 调试模式，关闭以禁用它。默认为打开。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `profiler.set_asyncio_debug`。一个基本示例如下：

{% example %}
action: |
  action: profiler.set_asyncio_debug
  data:
    enabled: true
{% endexample %}

这将启用 asyncio 调试模式。

### YAML 中的选项

{% options_yaml %}
enabled:
  description: 设置为 true 以启用 asyncio 调试模式，设置为 false 以禁用它。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

此动作不支持目标（target）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
