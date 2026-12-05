---
title: "创建内存分析"
action: profiler.memory
domain: profiler
description: "在设定的秒数内启动内存分析器。"
related_actions:
  - profiler.start
  - profiler.start_log_objects
  - profiler.lru_stats
---

使用此动作（action）可在指定的秒数内启动内存分析器。它可以帮助你分析 Home Assistant 如何使用内存。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中启动内存分析器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Profiler: 创建内存分析**。
6. 可选：设置运行分析的 **秒数**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Seconds:
  description: 运行分析的秒数。默认为 60。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `profiler.memory`。一个基本示例如下：

{% example %}
action: |
  action: profiler.memory
  data:
    seconds: 120
{% endexample %}

这会运行内存分析器 120 秒。

### YAML 中的选项

{% options_yaml %}
seconds:
  description: 运行分析的秒数。默认为 60。
  required: false
  type: float
{% endoptions_yaml %}

此动作不支持目标（target）。

## 了解更多

内存分析完成后，分析器会在你的配置目录中生成一个 `.hpy` 文件。确切路径会显示在通知中，方便你查找和复制。

你可以使用任何文本编辑器打开 `hpy` 文件。若要查看可视化表示，可以使用 [Heapy Profile Browser](https://guppy-pe.sourceforge.net/ProfileBrowser.html)，它是 guppy3 软件包的一部分，可以通过以下脚本启动：

```python
#!/usr/bin/python3
from guppy import hpy
hpy().pb()
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
