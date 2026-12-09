---
title: "自动化条件"
description: "条件决定自动化在触发器启动后是否继续运行。了解有哪些类型的条件、为什么它们检查当前状态，以及它们如何与构建块配合使用。"
related:
  - docs: /conditions/
    title: 可用条件列表
  - docs: /docs/automation/targets/
    title: 自动化目标
  - docs: /docs/automation/how-automations-react-to-changes/
    title: 自动化如何响应变化
  - docs: /docs/automation/testing/
    title: 测试自动化
---

条件检查某件事现在是否为真。例如，条件可以检查门是否关闭，或者是否有人在家。当[触发器](/home-assistant/docs/automation/trigger/)启动自动化时，Home Assistant 会检查这些条件。如果条件满足，自动化将运行其[动作](/home-assistant/docs/automation/action/)。如果不满足，自动化将停止。

您在自动化编辑器的 **And if** 部分中，通过 **Add condition** 添加条件。条件是可选的。如果没有条件，只要触发器启动自动化，自动化就会运行其动作。

## 内置条件和集成条件

- 随集成提供的条件以其检查的内容命名。集成条件包括 **Light is on** 和 **Sun is up**。
- 内置于 Home Assistant 的条件不与任何集成绑定。您可以将它们与来自任何集成的实体（entity）一起使用。内置条件包括 **State**、**Numeric state**、**Time** 和 **Template**。

有关所有条件，请参阅[可用条件列表](/home-assistant/conditions/)。内置条件位于 [General](/home-assistant/conditions/#homeassistant) 组中。**Device** 条件位于 [Device automation](/home-assistant/conditions/#device_automation) 组中。

许多条件会检查一个目标，例如某个灯或某个区域内的所有窗户。如果目标涵盖多个实体，**Condition passes if** 选项决定是其中一个还是全部必须匹配。详情请参阅[自动化目标](/home-assistant/docs/automation/targets/#conditions-any-and-all)。要排除部分目标，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。

## 条件检查当前状态

条件检查自动化运行那一刻的状态。

这就是为什么：

- 条件不会在变为真时启动自动化。要在某件事变为真时启动自动化，请使用触发器。
- 如果状态在检查之后发生变化，条件不会再次检查。自动化基于那一次检查继续运行或停止。

有关示例，请参阅[条件检查当前状态](/home-assistant/docs/automation/how-automations-react-to-changes/#conditions-check-the-current-state)。

## 条件和构建块

如果自动化有多个条件，则所有条件都必须满足。要以其他方式组合条件，请选择 **Add condition**，然后选择 **Blocks**：

- [**Or**](/home-assistant/conditions/or/)：只要内部至少有一个条件满足即满足。
- [**Not**](/home-assistant/conditions/not/)：内部所有条件都不满足时才满足。
- [**And**](/home-assistant/conditions/and/)：内部所有条件都满足时才满足。可在 **Or** 或 **Not** 块内使用。

您还可以在 **Then do** 下的动作之间检查条件：

- 要在条件不满足时停止剩余动作，请使用 [**Condition**](/home-assistant/building-blocks/condition/) 构建块。
- 要根据条件执行不同的操作，请使用 [**If-then**](/home-assistant/building-blocks/if/) 或 [**Choose**](/home-assistant/building-blocks/choose/)。

## 禁用条件

要在不使用某个条件的情况下测试自动化，请禁用该条件而不是删除它。在编辑器中，在该条件的 **Menu** {% icon "mdi:dots-vertical" %} 中，选择 **Disable**。详情请参阅[关闭触发器、条件或动作](/home-assistant/docs/automation/editor/#turning-off-a-trigger-condition-or-action)。

被禁用的条件会被跳过，就像它不存在一样。在 YAML 中，为该条件添加 `enabled: false`。`enabled` 也可以是一个[受限模板](/home-assistant/docs/templating/limited-templates/)或蓝图输入。受限模板不能使用变量，例如 `trigger`、`this` 或 `variables` 部分中的值。如果受限模板引用了变量，该条件将被禁用或导致错误。详情请参阅[受限模板中的变量](/home-assistant/docs/templating/limited-templates/#in-the-enabled-option-of-conditions)。对于 **And if** 部分中的条件，Home Assistant 会在自动化加载时检查一次该值。作为动作中独立步骤的条件则与其他步骤一样：其 `enabled` 选项可以是使用状态和变量的常规模板。详情请参阅[关闭步骤](/home-assistant/docs/automation/building-blocks/#turning-off-a-step)。

## 测试条件

您可以在不运行自动化的情况下检查某个条件现在是否满足。具体步骤请参阅[测试条件](/home-assistant/docs/automation/testing/#testing-a-condition)。
