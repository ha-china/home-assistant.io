---
title: "自动化如何响应变化"
description: "触发器如何响应变化、启动和重新加载时会发生什么、条件何时被检查，以及如何在两个条件都为真时启动自动化。"
related:
  - docs: /docs/automation/basics/
    title: 理解自动化
  - docs: /docs/configuration/events/
    title: 事件
  - docs: /docs/configuration/state_object/
    title: 状态与状态对象
---

自动化是在某件事发生变化时启动的，而不是在某件事持续为真时启动。它的条件只会在触发器响应之后立即检查一次。这两条规则解释了大多数自动化没有按预期运行的原因。要了解自动化的组成部分，请参阅[理解自动化](/home-assistant/docs/automation/basics/)。如需针对具体问题的帮助，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

## 触发器响应变化

触发器响应的是变化，例如灯被打开或太阳落山。自动化不会持续检查某件事是否为真。它等待变化发生，然后启动。在幕后，这些变化是[事件](/home-assistant/docs/configuration/events/)，其中大多数是实体[状态](/home-assistant/docs/configuration/state_object/)的变化。

这就是为什么：

- 一个**温度越过阈值**触发器，其**阈值类型**设置为**高于**、阈值为 25&nbsp;°C，当你在温度已经是 26&nbsp;°C 时保存自动化，它不会响应。只有当温度降到 25&nbsp;°C 或以下，然后再次升到 25&nbsp;°C 以上时，它才会响应。
- 一个应该在黑暗时运行的自动化，不会仅仅因为天已经黑了就启动。它是在天变黑时启动的，例如太阳落山时。
- [**等待触发器**](/home-assistant/building-blocks/wait_for_trigger/)的工作方式与触发器相同：它等待变化。如果它等待的状态在等待开始时已经存在，它会继续等待。

## 什么算作变化

并非实体的每次更新都会启动自动化：

- 一个没有设置**从**或**到**状态的[**状态改变**触发器](/home-assistant/triggers/state/)，在只有属性变化时也会响应，例如灯的亮度。触发器页面解释了如何只对状态本身的变化做出响应。
- 通常，将实体设置为它已有的状态不会产生状态改变事件，因此触发器不会响应。某些实体可以配置为即使值没有变化也发出更新。
- 大多数针对特定类型实体的触发器，例如[**灯被打开**](/home-assistant/triggers/light.turned_on/)，在实体从 `unavailable` 或 `unknown` 恢复时不会响应。**状态改变**触发器会响应这种变化，例如从 `unavailable` 到 `on`。如果**状态改变**触发器设置了**从**状态，例如 `off`，那么这种变化就不匹配。详情请参阅 [unavailable 和 unknown 状态](/home-assistant/docs/automation/trigger/#unavailable-and-unknown-state-behavior-in-triggers)。
- 使用**至少持续**时，只有当新状态持续了该时长，变化才算数。详情请参阅[**状态改变**触发器](/home-assistant/triggers/state/)。

## 启动、重新加载和重启

触发器只响应在它们被设置之后发生的变化。Home Assistant 在其启动结束时设置它们，并在你重新加载或保存自动化时再次设置。在 Home Assistant 启动过程中更早发生的变化，例如集成设置其实体时，不会启动自动化。

这就是为什么：

- **事件**设置为**启动**的 [**Home Assistant**](/home-assistant/triggers/homeassistant/) 触发器只在 Home Assistant 启动时响应。如果你之后重新加载、保存或打开自动化，该触发器在 Home Assistant 再次启动之前不会响应。
- 在触发器被设置时已经越过的阈值不会使其响应，即使重启之后也是如此。示例请参阅[触发器响应变化](#triggers-react-to-changes)。

重新加载、关闭再打开自动化以及重启，对自动化的影响各不相同：

- 当你重新加载自动化，或在编辑器中保存自动化时：
  - 只有你更改过的自动化会被重新设置。其他自动化不受影响。
  - 被更改自动化的运行会停止，正在进行中的**至少持续**等待会被取消。
  - **启动**的 **Home Assistant** 触发器不会响应。
- 当你关闭再打开一个自动化时：
  - 只有该自动化会被重新设置。
  - 关闭它会停止其运行，并取消正在进行中的**至少持续**等待。
  - **启动**的 **Home Assistant** 触发器不会响应。
- 当你重启 Home Assistant 时：
  - 所有自动化都会在启动结束时被重新设置。
  - 所有运行都会停止，所有正在进行中的**至少持续**等待都会被取消。
  - **启动**的 **Home Assistant** 触发器会响应。

被取消的**至少持续**等待不会自行继续。触发器只有在响应了新的变化之后才会重新开始等待。重新加载自动化的步骤请参阅[重新加载自动化](/home-assistant/docs/automation/yaml/#reloading-automations)。停止的运行会发生什么，请参阅[当运行在完成之前停止时](/home-assistant/docs/automation/modes/#when-a-run-stops-before-it-finishes)。

## 条件检查当前状态

条件会在触发器响应之后立即检查一次当前状态。到那时，状态可能已经与启动自动化的那个变化不同了。它之后不会被再次检查，也不会在它变为真时启动自动化。

这就是为什么：

- 如果触发器响应时条件不满足，则什么都不会发生，即使一分钟后条件满足了也是如此。
- 如果一个开关被打开又很快关闭，自动化会启动，但检查开关是否处于打开状态的条件已不再满足。
- [**等待模板**](/home-assistant/building-blocks/wait_template/)的工作方式与条件相同：如果模板在等待开始时已经为真，自动化会立即继续。

## 当两件事必须同时为真时

有时你希望自动化在两件事都为真时立即运行。例如，你希望当 Paulus 在家且太阳已落山时打开客厅的灯。如果触发器是“Paulus 到家”，条件是“已过日落”，那么只有当 Paulus 在日落后回家时自动化才会生效。如果 Paulus 在日落前回家，太阳落山时什么都不会发生。

触发器只响应一个变化。要覆盖两种情况，请为每个变化添加一个触发器，并为每种情况添加一个条件：

```text
(triggers)    When Paulus enters home, or when the sun sets
(conditions)  and Paulus is home, and it is after sunset
(action)      turn on the lights in the living room
```
