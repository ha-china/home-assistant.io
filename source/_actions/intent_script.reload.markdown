---
title: "重新加载"
action: intent_script.reload
domain: intent_script
description: "从 YAML 配置中重新加载意图脚本（intent script）。"
---

**意图脚本：重新加载**（Intent Script: Reload）动作会从 YAML 配置中重新加载你的意图脚本。当你修改了意图脚本配置，并希望 Home Assistant 在不重启的情况下应用这些更改时，请使用它。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开已有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **意图脚本：重新加载**。
6. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

此动作在界面中没有额外的选项。

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作引用为 `intent_script.reload`：

{% example %}
action: |
  action: intent_script.reload
{% endexample %}

这会从 YAML 配置中重新加载你的意图脚本。

### YAML 中的选项

此动作在 YAML 中没有额外的选项。

## 须知

- 只有管理员账户才能运行此动作。
- 如果你没有更改意图脚本配置，运行此动作不会产生任何可见的更改。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在计划的 YAML 同步后重新加载意图脚本

如果另一个进程会在设定时间之前更新你的意图脚本 YAML，你可以安排此动作，让 Home Assistant 自动获取这些更改。

- **触发器**：时间
  - **时间**：`03:05`
- **动作**：意图脚本：重新加载

{% details "在计划同步后重新加载意图脚本的 YAML 示例" %}

{% example %}
automation: |
  alias: "Reload intent scripts after nightly YAML sync"
  triggers:
    - trigger: time
      at: "03:05:00"
  actions:
    - action: intent_script.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
