---
title: "自动化模式"
description: "自动化模式定义了当自动化仍在运行时再次启动会发生什么。Home Assistant 有 single（单一）、restart（重启）、queued（排队）和 parallel（并行）四种模式。"
---

有时，自动化在上一次运行尚未结束时会再次启动，例如，它正在延迟中等待。自动化的模式会告诉 Home Assistant 在这种情况下该怎么做：忽略新的启动、重新开始、排队等待，或并行运行另一个副本。

大多数情况下，默认的 **Single**（单一）模式就是您想要的。其他模式是为特殊情况准备的，例如，一个通知自动化需要为每个事件运行一个新副本，或者一个长时间运行的序列需要在发生变化时从头重新开始。

要更改自动化的模式，请在可视化自动化编辑器中选择 **菜单** {% icon "mdi:dots-vertical" %} > **更改模式**。有关详细步骤，请参阅[更改自动化的模式](/home-assistant/docs/automation/editor/#changing-the-mode-of-an-automation)。

## 各种模式

- **Single**（单一）（`single`）：在自动化运行期间不会启动新的运行，并记录一条警告。这是默认模式。
- **Restart**（重启）（`restart`）：停止当前运行（包括正在进行的延迟或等待），并开始新的运行。只有当自动化的条件满足时，自动化才会重新启动。
- **Queued**（排队）（`queued`）：在之前所有运行完成后才启动新的运行。运行按照自动化被启动的顺序开始。只有当自动化在启动那一刻条件满足时，新的运行才会加入队列。
- **Parallel**（并行）（`parallel`）：立即启动一个新的、独立的运行，与之前的运行同时进行。

下图展示了一个包含 8 个动作的自动化。它在第一次运行刚完成动作 3 时第二次启动。根据模式的不同，会发生以下情况：

- **Single**（单一）：第一次运行继续执行动作 4 到 8。第二次启动不会运行，Home Assistant 会记录一条警告。
- **Restart**（重启）：第一次运行在动作 3 之后停止。新的运行立即从动作 1 开始，并执行全部 8 个动作。
- **Queued**（排队）：第一次运行继续执行动作 4 到 8。完成后，第二次运行从动作 1 开始，并执行全部 8 个动作。
- **Parallel**（并行）：第一次运行继续执行动作 4 到 8。同时，第二次运行从动作 1 开始，并执行全部 8 个动作。

<p class='img'>
  <img src='/home-assistant/images/integrations/script/script_modes.jpg' alt='Diagram of what happens to a second start in each mode: single ignores it with a warning, restart stops the first run and starts over, queued runs it after the first run, and parallel runs both at the same time.'>
</p>

## 设置最大运行次数

对于 **Queued**（排队）和 **Parallel**（并行）模式，您可以设置最大运行次数。在 **Queued**（排队）模式下，该限制包括正在执行的运行和队列中等待的运行。在 **Parallel**（并行）模式下，它包括同时执行的所有运行。默认值为 10，最小值为 2。

要在 UI 中设置，请在[更改模式](/home-assistant/docs/automation/editor/#changing-the-mode-of-an-automation)时使用 **队列长度** 或 **最大并行运行次数**。在 YAML 中，请使用 `max` 选项。

当自动化在达到最大次数时启动，新的运行不会启动。对于 **Single**（单一）模式，最大次数实际上为 1。

## 更改日志中的警告

当新的运行无法启动时，Home Assistant 会记录一条警告。在 **Single**（单一）模式下，警告为 `Already running`。在 **Queued**（排队）和 **Parallel**（并行）模式下，警告为 `Maximum number of runs exceeded`。

您可以将此消息记录为其他[日志级别](/home-assistant/integrations/logger/#log-levels)，或者完全不记录。**更改模式**对话框没有此选项，因此您需要在 YAML 中添加它。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开该自动化。
2. 在顶部栏中，选择 **菜单** {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。
3. 添加 `max_exceeded` 选项，并指定您想要的日志级别。要完全不记录该消息，请使用 `silent`：

   ```yaml
   max_exceeded: silent
   ```

4. 选择 **保存**。
   - 结果：下次自动化无法启动新的运行时，Home Assistant 会以此级别记录该消息，或者完全不记录。默认级别为 `warning`。

## 当运行在完成之前停止时

自动化的运行可能会在到达最后一个动作之前停止，例如在延迟中等待时。模式决定了在运行期间自动化再次启动时会发生什么。运行也可能因其他原因停止，例如：

- 原因：Home Assistant 重启，例如为了安装更新。
  - 结果：所有运行都会停止。正在进行的延迟、等待或触发器持续时间（例如 **至少持续**）会丢失。自动化在重启后不会继续。
- 原因：您在自动化编辑器中保存了更改后的自动化，或者在 YAML 中更改后重新加载自动化。
  - 结果：已更改自动化的运行会停止。未更改的自动化会继续运行。
- 原因：您关闭了自动化，例如，在自动化编辑器中使用 **禁用**。
  - 结果：正在运行的动作也会停止。[**关闭自动化**](/home-assistant/actions/automation.turn_off/)动作有一个 **停止动作** 选项，可以让正在运行的动作改为执行完毕。
- 原因：您更改了自动化的实体 ID。
  - 结果：正在运行的动作会继续。正在进行的触发器持续时间（例如 **至少持续**）会丢失。

## 用定时器替代长延迟

由于重启会停止所有运行，自动化内部的长延迟（例如数小时）可能会丢失。定时器[辅助元素](/home-assistant/docs/configuration/helpers/#what-happens-to-a-helper-value-after-a-restart)（helper）可以在重启后保留其剩余时间。这适用于自动化一次只在一处等待，且延迟之后的动作不需要来自触发器的信息（例如哪个传感器启动了自动化）的情况。如果定时器已经在运行，再次启动它会重新开始计时。对于固定的时间点，您可以改用 [**时间**](/home-assistant/triggers/time/)触发器。

1. 创建一个定时器：
   1. 前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}，选择 **创建辅助元素**，然后选择 **定时器**。
   2. 输入 **名称**，并将 **持续时间** 设置为自动化应等待的时间。
   3. 打开 **Home Assistant 启动时恢复状态和时间**，然后选择 **创建**。
2. 在自动化中，将延迟替换为新定时器的 [**启动定时器**](/home-assistant/actions/timer.start/)动作，并保存自动化。
3. 为延迟之后的动作创建第二个自动化：
   1. 作为触发器，为新定时器添加 [**定时器完成**](/home-assistant/triggers/timer.finished/)。
   2. 添加延迟之后的动作，并保存自动化。
   - 结果：当定时器完成时，第二个自动化会运行剩余的动作，即使期间 Home Assistant 重启过。

如果定时器在 Home Assistant 关闭期间到期，那么当 Home Assistant 再次启动时，**定时器完成**触发器不会作出反应。

有关更多组合方式，请参阅[使用哪种工具](/home-assistant/docs/automation/which-tool-to-use/#combining-the-tools)。

## 示例：节流自动化

有些自动化应该每 5 分钟只运行一次，即使它们被更频繁地启动。为此，请使用 **Single**（单一）模式并在末尾添加延迟，并让被忽略的启动不再产生警告。

```yaml
automation:
  - mode: single
    max_exceeded: silent
    triggers:
      - ...
    actions:
      - ...
      # Wait 5 minutes before the automation can run again
      - delay:
          minutes: 5
```

## 示例：排队自动化

有时，自动化控制的设备无法同时处理多个命令。这时，请使用 **Queued**（排队）模式。每个新的运行都会等待之前的运行完成。

```yaml
automation:
  - mode: queued
    max: 25
    triggers:
      - ...
    actions:
      - ...
```
