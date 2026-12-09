---
title: "该使用哪个工具：自动化、脚本、场景、蓝图还是辅助元素"
description: "自动化、脚本、场景、蓝图和辅助元素有重叠之处。了解它们的区别、何时使用哪个，以及如何组合使用。"
related:
  - docs: /docs/automation/basics/
    title: Understanding automations
  - docs: /docs/script/
    title: Scripts
  - docs: /docs/scene/
    title: Scenes
  - docs: /docs/blueprint/
    title: About blueprints
---

Home Assistant 提供五种让家中实现各种功能的工具：自动化、脚本、场景、蓝图和辅助元素（helper）。它们有重叠之处，许多任务会同时用到其中多个。本页介绍每种工具的用途，以及它们如何协同工作。

## 五种工具

本节针对每种工具说明它是什么、何时使用，以及何时使用其他工具更合适。如果你不知道从哪里开始：家中大多数想要实现的功能都始于一个自动化。当自动化需要时，再添加其他工具。

### 自动化

- 它是什么
  - 一组在发生变化时自动启动的步骤，例如，日落时或门打开时。
- 何时使用
  - 当家中发生某种变化时，需要有相应的事情发生。
- 不适用于
  - 主要由你自己启动的步骤，例如，通过仪表盘上的按钮。你可以自己运行自动化的动作，但脚本更合适。

详情请参阅[了解自动化](/home-assistant/docs/automation/basics/)。

### 脚本

- 它是什么
  - 一组保存下来的步骤，在你启动时运行。它没有触发器。
- 何时使用
  - 你想从仪表盘、通过 Assist 或从多个自动化中启动相同的步骤。
  - 你想通过字段（field）在每次运行时为步骤提供不同的值。
- 不适用于
  - 自行对变化做出反应。脚本只有在被启动时才会运行。这请使用自动化。

详情请参阅[脚本](/home-assistant/docs/script/)。

### 场景

- 它是什么
  - 为多个设备保存的一组状态，Home Assistant 会一次性应用它们。
- 何时使用
  - 多个灯光和设备需要同时进入特定状态，例如，电影之夜时调暗灯光并关闭窗帘。
- 不适用于
  - 依次执行的步骤、等待或决策。这请使用脚本或自动化。

详情请参阅[场景](/home-assistant/docs/scene/)。

### 蓝图

- 它是什么
  - 用于自动化、脚本或模板实体（template entity）的可复用模板，带有需要你填写的输入项。
- 何时使用
  - 你需要为多个房间或设备使用相同的自动化。
  - 你想使用社区中其他人已经制作好的自动化。
- 不适用于
  - 为只需要使用一次的自动化编写自己的蓝图。请直接创建自动化。

详情请参阅[关于蓝图](/home-assistant/docs/blueprint/)。

### 辅助元素

- 它是什么
  - 一个由你自己创建的 {% term entity %}。
  - 有些辅助元素存储一个值或状态，例如，开关、计时器、日程或下拉列表。
  - 另一些从其他实体计算出一个值，例如，多个传感器的最小值。
  - 还有一些组合或控制其他实体，例如，作为一个整体控制的灯光组。
- 何时使用
  - 自动化需要记住某些内容，或者你想在不编辑自动化的情况下改变其行为。
- 不适用于
  - 对变化做出反应或依次执行步骤。这请使用自动化或脚本，并让它使用该辅助元素。

你在 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} 中创建辅助元素。有关可创建的所有辅助元素，请参阅[辅助元素列表](/home-assistant/integrations/#helper)。

有些辅助元素使用[模板](/home-assistant/docs/templating/)计算其值，模板是一小段代码，例如，组合多个传感器的值。

详情请参阅[辅助元素](/home-assistant/docs/configuration/helpers/)。

## 组合使用这些工具

大多数情况下，你会组合使用这些工具。以下组合很常见：

- 激活场景的自动化
  - 例如，当你开始看电影时，一个自动化激活电影之夜场景。场景保存状态，自动化决定何时应用。
- 运行脚本的自动化
  - 如果多个自动化需要执行相同的步骤，请将这些步骤放入一个脚本中，并让每个自动化运行它。当你更改步骤时，只需更改脚本。
- 使用开关辅助元素暂停自动化
  - 创建一个[**Toggle**](/home-assistant/integrations/input_boolean/)辅助元素，例如，“Motion lights active”，并在自动化中添加一个检查它的条件。要暂停自动化，只需关闭该开关。任何能使用仪表盘的人都可以做到，无需编辑自动化。
- 使用计时器辅助元素代替长时间延迟
  - 自动化中的[延迟](/home-assistant/building-blocks/delay/)在 Home Assistant 重启时会停止。启用了 **Restore state and time when Home Assistant starts** 的[**Timer**](/home-assistant/integrations/timer/)辅助元素在重启后会继续。在一个自动化中启动计时器，在另一个自动化中使用[**Timer finished**](/home-assistant/triggers/timer.finished/)触发器对其做出反应。
  - 如果计时器在 Home Assistant 关闭期间到期，则当 Home Assistant 再次启动时，**Timer finished** 触发器不会运行。详情请参阅[**Timer finished**](/home-assistant/triggers/timer.finished/)触发器。
- 使用日程辅助元素代替多个时间触发器
  - [**Schedule**](/home-assistant/integrations/schedule/)辅助元素保存一周中每天的时间段，例如，供暖应开启的小时数。自动化通过[**Schedule block started**](/home-assistant/triggers/schedule.block_started/)触发器做出反应，或检查[**Schedule is on**](/home-assistant/conditions/schedule.is_on/)条件。要更改时间，你只需编辑日程，而无需编辑自动化。
- 使用蓝图在每个房间创建相同的自动化
  - 例如，由动作感应触发的灯。基于蓝图为每个房间创建一次自动化，并填入该房间的动作传感器和灯。
