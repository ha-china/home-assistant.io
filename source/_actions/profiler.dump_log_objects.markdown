---
title: "转储日志对象"
action: profiler.dump_log_objects
domain: profiler
description: "将内存中给定类型的对象的表示形式记录到日志中。"
related_actions:
  - profiler.start_log_objects
  - profiler.stop_log_objects
  - profiler.start_log_object_sources
---

使用此动作来调查内存中的对象。当[开始记录对象](/home-assistant/actions/profiler.start_log_objects/)显示内存中某组对象在增长时，此动作可以帮助你进行调查。每个与给定**类型**匹配的对象的表示形式都会被记录到日志中。

此动作需要管理员账户。

{% include actions/ui_header.md %}

要从自动化或脚本中转储日志对象：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **Profiler: Dump log objects**。
6. 设置要转储到日志中的对象的**类型**。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Type:
  description: 要转储到日志中的对象类型。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `profiler.dump_log_objects`。一个基本示例如下：

{% example %}
action: |
  action: profiler.dump_log_objects
  data:
    type: RenderInfo
{% endexample %}

这会将内存中每个 `RenderInfo` 对象的表示形式记录到日志中。

### YAML 中的选项

{% options_yaml %}
type:
  description: 要转储到日志中的对象类型。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标。

## 了解更多

此动作可用于调查内存中对象的状态。例如，如果你的系统中有渲染过于频繁的模板，你可以通过转储 `Template` 对象来找出哪些模板是问题的根源：

```yaml
action: profiler.dump_log_objects
data:
  type: Template
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
