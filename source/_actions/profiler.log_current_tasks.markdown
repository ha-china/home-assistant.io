---
title: "记录当前 asyncio 任务"
action: profiler.log_current_tasks
domain: profiler
description: "记录所有当前正在运行的任务。"
related_actions:
  - profiler.log_event_loop_scheduled
  - profiler.log_thread_frames
  - profiler.set_asyncio_debug
---

使用此动作记录所有当前正在运行的任务。这有助于你排查任务泄漏，或找出延迟启动的任务。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要在自动化或脚本中记录当前任务：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Profiler: Log current asyncio tasks**。
6. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.log_current_tasks`。一个基本示例如下：

{% example %}
action: |
  action: profiler.log_current_tasks
{% endexample %}

这将记录所有当前正在运行的任务。

此动作不支持目标。

## 了解更多

每个正在运行的任务都会被记录，类似如下示例：

```txt
[homeassistant.components.profiler] Task: <Task pending name='Task-1133' coro=<HubConnector._listener() running at /usr/local/lib/python3.12/site-packages/aioharmony/hubconnector_websocket.py:362> wait_for=<Future pending cb=[Task.task_wakeup()]>>
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
