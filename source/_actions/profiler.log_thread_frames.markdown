---
title: "记录线程帧"
action: profiler.log_thread_frames
domain: profiler
description: "记录每个正在运行的线程的当前帧。"
related_actions:
  - profiler.log_current_tasks
  - profiler.log_event_loop_scheduled
  - profiler.dump_sockets
---

使用此动作记录每个正在运行的线程的当前帧。这可以帮助您发现失控的线程、找出执行器过载的原因，或排查其他线程问题。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中记录线程帧：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Profiler: Log thread frames**。
6. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.log_thread_frames`。一个基本示例如下：

{% example %}
action: |
  action: profiler.log_thread_frames
{% endexample %}

这会记录每个正在运行的线程的当前帧。

此动作不支持目标。

## 了解更多

每个线程的帧都会被记录，类似于此示例：

```txt
[homeassistant.components.profiler] Thread [SyncWorker_6]: File "/usr/local/lib/python3.8/threading.py", line 890, in _bootstrap
    self._bootstrap_inner()
  File "/usr/local/lib/python3.8/threading.py", line 932, in _bootstrap_inner
    self.run()
  File "/usr/local/lib/python3.8/threading.py", line 870, in run
    self._target(*self._args, **self._kwargs)
  File "/usr/local/lib/python3.8/concurrent/futures/thread.py", line 80, in _worker
    work_item.run()
  File "/usr/local/lib/python3.8/concurrent/futures/thread.py", line 57, in run
    result = self.fn(*self.args, **self.kwargs)
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
