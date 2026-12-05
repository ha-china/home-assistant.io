---
title: "转储已使用的套接字"
action: profiler.dump_sockets
domain: profiler
description: "记录 Home Assistant 使用的所有套接字。"
related_actions:
  - profiler.log_current_tasks
  - profiler.log_event_loop_scheduled
  - profiler.log_thread_frames
---

使用此操作记录 Home Assistant 使用的所有套接字。这可以帮助你识别当前打开了哪些网络连接，主要用于排查未被正确关闭的连接。

此操作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中转储套接字：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Dump used sockets**。
6. 选择 **Save**。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `profiler.dump_sockets`。一个基本示例如下：

{% example %}
action: |
  action: profiler.dump_sockets
{% endexample %}

这将记录 Home Assistant 使用的所有套接字。

此操作不支持目标。

## 相关信息

套接字会被记录下来，类似于此示例：

```txt
[homeassistant.components.profiler] Sockets used by Home Assistant:
<socket.socket [closed] fd=-1, family=2, type=1, proto=6>
<socket.socket fd=97, family=2, type=1, proto=6, laddr=('192.168.1.10', 80), raddr=('192.168.1.14', 59086)>
<socket.socket fd=7, family=1, type=1, proto=0>
<socket.socket fd=11, family=10, type=1, proto=6, laddr=('::', 80, 0, 0)>
<socket.socket fd=12, family=2, type=1, proto=6, laddr=('0.0.0.0', 80)>
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
