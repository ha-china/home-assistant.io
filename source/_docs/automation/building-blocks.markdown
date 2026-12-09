---
title: "自动化和脚本中的构建模块"
description: "使用构建模块在自动化和脚本中等待、重复、选择以及同时运行步骤，可在编辑器或 YAML 中操作。"
toc: true
related:
  - docs: /building-blocks/
    title: 构建模块列表
  - docs: /docs/automation/action/
    title: 动作
  - docs: /docs/script/
    title: 脚本
  - docs: /docs/automation/editor/
    title: 自动化编辑器
  - docs: /docs/automation/yaml/
    title: YAML 中的自动化
  - docs: /docs/automation/trigger-data/
    title: 模板中的触发器数据
---

当自动化或脚本运行时，它会依次执行一系列步骤。每个步骤要么是一个动作，要么是一个构建模块：

- **构建模块**（building block）控制其他步骤是否运行、何时运行以及以何种顺序运行。它可以检查条件、等待、重复步骤、在多个步骤之间进行选择，或者同时运行多个步骤。
- **动作**（action）让某件事情发生，例如打开灯或发送通知。有关动作的更多信息，请参阅[自动化和脚本中的动作](/home-assistant/docs/automation/action/)。

自动化和脚本使用相同的构建模块。

## 自动化和脚本如何运行其步骤

当自动化启动时，它首先检查**并且如果**下的条件。如果条件满足，它会自上而下地执行**那么执行**下的步骤。脚本没有条件部分，因此会立即执行**序列**下的步骤。

区别在于它们的运行方式：自动化在其某个触发器响应时自动运行，而脚本则是在你启动它时运行，例如从仪表盘、从自动化中启动，或通过 Assist 启动。有关两者区别的更多信息，请参阅[概念和术语](/home-assistant/getting-started/concepts-terminology/#scripts)。

要在编辑器中添加步骤，请选择**添加动作**。要添加构建模块，请在该对话框中选择**模块**。在 YAML 中，动作和构建模块写在同一个列表中。详情请参阅[在 YAML 中编写步骤](#writing-steps-in-yaml)。

有关如何创建脚本、向脚本传递值以及等待脚本完成，请参阅[脚本](/home-assistant/docs/script/)。有关 YAML 中的脚本，请参阅[脚本集成](/home-assistant/integrations/script/)。

## 可用的构建模块

每个构建模块都有自己独立的页面，介绍其选项和示例，并按类别归入[构建模块列表](/home-assistant/building-blocks/)。

## 适用于任何步骤的选项

这些选项适用于每个步骤，包括动作和构建模块。唯一的例外是**出错时继续**，条件没有此选项。

<a id="continuing-on-error"></a>

### 在步骤失败时继续

默认情况下，当某个步骤失败时，自动化或脚本会停止运行。该次运行会被标记为失败，并记录错误。如果某个步骤即使失败也不影响其余部分，例如向一个不可靠的服务发送通知，你可以选择继续执行下一步。

在编辑器中，在该步骤的**菜单** {% icon "mdi:dots-vertical" %} 中，选择**出错时继续**。详情请参阅[动作失败后继续运行](/home-assistant/docs/automation/editor/#continuing-after-an-action-fails)。

在 YAML 中，为该步骤添加 `continue_on_error: true`：

{% example %}
action: |
  - alias: "If this one fails..."
    continue_on_error: true
    action: notify.super_unreliable_service_provider
    data:
      message: "I'm going to error out..."

  - alias: "This one still runs"
    action: persistent_notification.create
    data:
      title: "Hi there!"
      message: "I'm fine..."
{% endexample %}

**出错时继续**不会忽略配置中的错误，例如损坏的模板。错误仍会显示在追踪信息和日志中。

如果动作的目标不可用或不存在，该动作不会失败。Home Assistant 会跳过该目标并记录一条警告，因此即使没有**出错时继续**，下一步也会运行。但如果你直接选择的实体不支持该动作，或者该动作应返回响应数据而其所有目标都不匹配，则该动作会失败。

<a id="disabling-an-action"></a>

### 关闭某个步骤

如果想在自动化或脚本中暂时不使用某个步骤，可以关闭该步骤而不是删除它。在你重新开启之前，Home Assistant 会跳过它。

在编辑器中，在该步骤的**菜单** {% icon "mdi:dots-vertical" %} 中，选择**禁用**。详情请参阅[关闭触发器、条件或动作](/home-assistant/docs/automation/editor/#turning-off-a-trigger-condition-or-action)。

在 YAML 中，为该步骤添加 `enabled: false`：

{% example %}
automation: |
  actions:
    # This step is skipped.
    - enabled: false
      alias: "Notify that the ceiling light is being turned on"
      action: notify.notify
      data:
        message: "Turning on the ceiling light!"

    # This step runs.
    - alias: "Turn on the ceiling light"
      action: light.turn_on
      target:
        entity_id: light.ceiling
{% endexample %}

`enabled` 也可以是一个[模板](/home-assistant/docs/templating/)。Home Assistant 会在该步骤即将运行时渲染该模板。模板可以使用实体的状态、当前时间以及变量，例如 `trigger`、`this` 以及来自 `variables` 部分的值。如果结果为 false，Home Assistant 会跳过该步骤。如果模板无法渲染，运行将因错误而停止。这也适用于作为独立步骤的条件。对于**并且如果**中的条件或其他步骤（例如**如果-那么**）内部的条件，请参阅[禁用条件](/home-assistant/docs/automation/condition/#disabling-a-condition)。

在{% term blueprint %}中，应使用 `!input` 将 `enabled` 直接设置为蓝图输入，而不是通过模板。请为该输入使用[布尔选择器](/home-assistant/docs/blueprint/selectors/#boolean-selector)，这样它的值就是 `true` 或 `false`。如果使用其他选择器（例如实体选择器），其值将是一个实体 ID，会被视为 `true`，因此该步骤将始终运行。

```yaml
blueprint:
  name: "Optional delay"
  domain: automation
  input:
    use_delay:
      name: "Wait 35 minutes"
      selector:
        boolean:

actions:
  - delay: "0:35"
    enabled: !input use_delay
```

## 在 YAML 中编写步骤

在 YAML 中，步骤是自动化中 `actions:` 下的一个列表，或脚本中 `sequence:` 下的一个列表。如果只有一个步骤，可以省略列表。

每个步骤都可以有一个 `alias`。别名是编辑器和追踪信息中显示的步骤名称。在编辑器中，你可以通过**重命名**来设置它。

在自动化中，步骤位于 `actions:` 下：

{% example %}
automation: |
  actions:
    - alias: "Turn on ceiling light"
      action: light.turn_on
      target:
        entity_id: light.ceiling
    - alias: "Notify that ceiling light is turned on"
      action: notify.notify
      data:
        message: "Turned on the ceiling light!"
{% endexample %}

在脚本中，相同的步骤位于 `sequence:` 下：

{% example %}
script: |
  sequence:
    - alias: "Turn on ceiling light"
      action: light.turn_on
      target:
        entity_id: light.ceiling
    - alias: "Notify that ceiling light is turned on"
      action: notify.notify
      data:
        message: "Turned on the ceiling light!"
{% endexample %}

在自动化中，步骤中的模板可以使用 `trigger` 变量，它描述了是什么启动了该自动化。详情请参阅[可用的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。
