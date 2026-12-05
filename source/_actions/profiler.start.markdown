---
title: "创建系统性能分析"
action: profiler.start
domain: profiler
description: "在设定的秒数内启动性能分析器。"
related_actions:
  - profiler.memory
  - profiler.start_log_objects
  - profiler.dump_log_objects
---

使用此动作可在指定的秒数内启动性能分析器（profiler）。它会收集一组统计数据，显示 Home Assistant 的每个部分各占用多少时间，从而帮助您排查性能问题或行为异常的集成（integration）。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中启动性能分析器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Create system profile**。
6. 可选：设置运行性能分析的 **Seconds** 数量。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Seconds:
  description: 运行性能分析的秒数。默认为 60。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.start`。一个基本示例如下：

{% example %}
action: |
  action: profiler.start
  data:
    seconds: 120
{% endexample %}

这会运行性能分析器 120 秒。

### YAML 中的选项

{% options_yaml %}
seconds:
  description: 运行性能分析的秒数。默认为 60。
  required: false
  type: float
{% endoptions_yaml %}

此动作不支持目标（target）。

## 了解更多

性能分析完成后，性能分析器会在您的配置目录中生成一个 Python `cprof` 文件和一个 `callgrind.out` 文件。这些文件的确切路径会显示在通知中，方便您查找并复制它们。

要查看 `cprof` 文件，请使用：

- [SnakeViz](https://jiffyclub.github.io/snakeviz/)
- [Gprof2dot](https://github.com/jrfonseca/gprof2dot)

要查看 `callgrind.out` 文件，请使用：

- [KCachegrind 或 QCachegrind](https://kcachegrind.github.io/)
- [Gprof2dot](https://github.com/jrfonseca/gprof2dot)

gprof2dot 工具会生成 [DOT](https://www.graphviz.org/doc/info/lang.html) 文件，您可以使用 [Graphviz](https://www.graphviz.org/) 中的 `dot` 工具将其转换为图片，或使用 [xdot](https://github.com/jrfonseca/xdot.py) 直接查看。`-e` 和 `-n` 参数用于设置将函数包含在输出文件中所需的最低百分比。
例如：

- 要生成 DOT 文件：

   

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
