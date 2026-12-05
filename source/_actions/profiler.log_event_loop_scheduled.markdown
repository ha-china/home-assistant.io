---
title: "记录事件循环调度"
action: profiler.log_event_loop_scheduled
domain: profiler
description: "记录事件循环中调度的内容。"
related_actions:
  - profiler.log_current_tasks
  - profiler.log_thread_frames
  - profiler.dump_sockets
---

使用此操作记录事件循环中调度的内容。这可以帮助您找出在 Home Assistant 停止时未停止监听器的集成，或者没有足够的锁定机制来避免在上一次更新完成之前调度更新的集成。

此操作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中记录事件循环调度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Log event loop scheduled**。
6. 选择 **Save**。

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `profiler.log_event_loop_scheduled`。一个基本示例如下：

{% example %}
action: |
  action: profiler.log_event_loop_scheduled
{% endexample %}

这将记录事件循环中当前调度的内容。

此操作不支持目标。

## 相关信息

每个即将进行的调度项都会被记录，类似于此示例：

```txt
[homeassistant.components.profiler] Scheduled: <TimerHandle when=1528307.1818668307 async_track_point_in_utc_time.<locals>.run_action(<Job HassJobType.Coroutinefunction <bound method DataUpdateCoordinator._handle_refresh_interval of <homeassistant.components.screenlogic.ScreenlogicDataUpdateCoordinator object at 0x7f985d896d30>>>) at /usr/src/homeassistant/homeassistant/helpers/event.py:1175>
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
