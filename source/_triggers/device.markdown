---
title: "设备"
trigger: device
domain: device_automation
description: "当设备上发生某些事情时触发，例如遥控器上的按钮被按下。"
related_triggers:
  - state
  - numeric_state
  - event
---

当{% term device %}上发生某些事情时（例如遥控器上的按钮被按下），**设备**触发器会启动一个{% term automation %}。你先选择一个设备，然后选择该设备提供的触发器之一，例如 **"打开"被按下**。该列表来自设备的{% term integration %}，并非每个设备都提供触发器。

对于大多数变化，例如门被打开或灯被打开，请改用特定用途的触发器，例如[门被打开](/home-assistant/triggers/door.opened/)或[灯被打开](/home-assistant/triggers/light.turned_on/)。**设备**触发器用于按钮按下以及其他触发器无法覆盖的事件。

## 在设备触发器和其他触发器之间选择

对于没有实体的按钮按下和其他{% term events %}，请使用**设备**触发器。

对于其他触发器也能覆盖的变化，请改用那些触发器，例如**门被打开**或**温度越过阈值**。它们更易于设置和阅读。如果你以实体或区域为目标而不是设备，它们也更容易在 YAML 中共享，并且在你更换设备后仍能继续工作，只要新实体获得相同的实体 ID 或位于同一区域。

## 设备触发器与其他触发器的区别

大多数触发器以你想要响应的内容命名，例如**门被打开**。**设备**触发器从设备出发，显示其集成（integration）为它提供的触发器。它们分为两类：

- 其中许多响应特定用途的触发器也能覆盖的变化，例如灯被打开。对于这些情况，请改用特定用途的触发器。
- 某些设备（例如一些 Zigbee 遥控器）在没有{% term entity %}的情况下报告按钮按下。**设备**触发器是唯一列出这些按钮按下的触发器，因此你可以选择它们。否则，你需要在**收到手动事件**触发器中自己输入事件详情。

## 从设备出发的两种方式

**添加触发器**对话框有两个选项卡：**按类型**和**按目标**。两者都可以让你从设备出发，但只有**按类型**能让你得到一个**设备**触发器。步骤见[将设备触发器添加到自动化](#adding-the-device-trigger-to-an-automation)。

在**按目标**下，你可以选择一个设备，然后从适用于其实体的触发器中进行选择。你会得到一个触发器，例如**门被打开**，以该设备为目标。它不是**设备**触发器。

这两个列表中通常都有响应相同事情的触发器，例如**门被打开**和**前门被打开**。没有实体的按钮按下只会出现在**设备**触发器中。

要区分它们，请看名称。许多**设备**触发器包含你的实体名称，例如**前门被打开**。其他触发器则有一个通用名称，例如**门被打开**。

{% include triggers/ui_header.md %}

### 将设备触发器添加到自动化

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择**按类型**。在**通用**下，选择**设备**。
   - 你也可以搜索**设备**。
5. 在**设备**下，选择你想要监视的设备。
6. 在**触发器**下，选择什么应该启动自动化。
   - 某些触发器会显示更多选项，例如**持续时间**、**高于**或**低于**。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要监视的设备。
  required: true
Trigger:
  description: 什么应该启动自动化。列表显示该设备提供的触发器，例如**客厅灯被打开**或**"打开"被按下**。
  required: true
Duration:
  description: 仅适用于某些触发器，例如灯被打开或关闭。触发器仅在设备保持新状态达到该时长后才响应。默认情况下，触发器立即响应。
  required: false
Above:
  description: 仅适用于某些触发器，例如传感器数值。当数值升高于此数字时触发器响应。对于传感器，至少设置**高于**或**低于**之一。无默认值。
  required: false
Below:
  description: 仅适用于某些触发器，例如传感器数值。当数值低于此数字时触发器响应。对于传感器，至少设置**高于**或**低于**之一。无默认值。
  required: false
From:
  description: 仅适用于某些触发器，例如选择实体（select entity）上的选项更改。要从中更改的状态。如果留空，触发器会响应来自任何状态的更改。
  required: false
To:
  description: 仅适用于某些触发器。要响应的新状态，例如**制热**。对于某些触发器（例如**恒温器 HVAC 模式更改**）为必填。对于其他触发器（例如选择实体上的选项更改）为可选。
  required: false
Zone:
  description: 仅适用于某些触发器，例如**手机进入地理区域**。对于这些触发器为必填。要监视的地理区域。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在{% term YAML %}中，使用 `trigger: device`。**设备**触发器通过内部 ID（而不是名称）来引用设备，通常还有实体。获取 YAML 的最简单方法是先在编辑器中创建触发器。然后，在该触发器上，选择**菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**。一个基本示例如下所示：

{% example %}
trigger: |
  trigger: device
  device_id: 3f6a9c2e1b4d7f8a0c5e2b9d6a3f1c7e
  entity_id: 7c1e4a9b2d5f8e3a6c0b9d2f5a8e1c4b
  domain: light
  type: turned_on
{% endexample %}

当该设备的灯被打开时，此触发器会响应。

### YAML 中的选项

在 YAML 中，这些选项有不同的名称。**设备**变为 `device_id`。你选择的**触发器**变为 `domain`、`type`，以及（取决于触发器）`entity_id` 或 `subtype`。**持续时间**、**高于**、**低于**、**从**、**到**和**地理区域**分别变为 `for`、`above`、`below`、`from`、`to` 和 `zone`。

以下列表显示了常见选项。某些集成会添加自己的选项。例如，某些 Z-Wave 触发器还需要 `command_class`。要获取你的设备的确切选项，请在编辑器中创建触发器并复制其 YAML。

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `device`。
  required: true
  type: string
device_id:
  description: 要监视的设备的 ID。
  required: true
  type: string
domain:
  description: 提供该触发器的集成或实体域（domain），例如 `light`、`sensor` 或 `zha`。
  required: true
  type: string
type:
  description: 什么应该启动自动化，例如 `turned_on`、`turned_off` 或 `remote_button_short_press`。可用类型取决于域和设备。
  required: true
  type: string
entity_id:
  description: 基于实体的触发器为必填。要监视的设备的实体。编辑器存储实体的内部 ID。实体 ID（例如 `light.living_room`）也可以。
  required: false
  type: string
subtype:
  description: 仅适用于某些触发器。进一步细化类型，例如按下了哪个按钮。
  required: false
  type: string
for:
  description: >
    仅适用于某些触发器。设备必须在新状态中保持多长时间，触发器才会响应。使用带有 `days`、`hours`、`minutes`、`seconds` 或 `milliseconds` 的映射，例如 `minutes: 30`。时间字符串（例如 `"00:30:00"`）在这里不起作用。默认情况下，触发器立即响应。
  required: false
  type: map
above:
  description: 仅适用于某些触发器。当数值升高于此数字时触发器响应。对于传感器，至少设置 `above` 或 `below` 之一。无默认值。
  required: false
  type: float
below:
  description: 仅适用于某些触发器。当数值低于此数字时触发器响应。对于传感器，至少设置 `above` 或 `below` 之一。无默认值。
  required: false
  type: float
from:
  description: 仅适用于某些触发器，例如选择实体上的选项更改。要从中更改的状态。如果省略，触发器会响应来自任何状态的更改。
  required: false
  type: string
to:
  description: 仅适用于某些触发器。要响应的新状态，例如 `heat`。对于某些触发器（例如恒温器上的 HVAC 模式更改）为必填。对于其他触发器（例如选择实体上的选项更改）为可选。
  required: false
  type: string
zone:
  description: 仅适用于某些触发器，例如设备追踪器进入或离开地理区域。对于这些触发器为必填。地理区域的实体 ID，例如 `zone.home`。
  required: false
  type: string
{% endoptions_yaml %}

## 值得了解

- 当你在编辑器中创建触发器时，它使用内部 ID，因此你可以重命名设备或更改实体 ID 而无需编辑触发器。更改实体 ID 后，请重启 Home Assistant 或{% term reload %}你的自动化。之后触发器会自动获取新的实体 ID。
- 如果你在 YAML 中写入了实体 ID（例如 `light.living_room`），则在该实体 ID 更改时需要更新触发器。
- 如果你移除了设备（例如，因为你用新的物理设备替换了它），自动化将停止工作。在下次重启或重新加载后，{% my repairs title="**Settings** > **System** > **Repairs**" %} 会显示该自动化设置失败，并带有 `Unknown device` 错误。如果你只移除了实体，则错误为 `Unknown entity`。如果你在 YAML 中写入了实体 ID（例如 `light.living_room`），则不会显示错误。触发器保持设置状态，但在你更新它之前不会响应。
- 对于已移除的设备，编辑器会显示**编辑器不适用于未知设备**。要修复自动化，请删除该触发器并使用新设备重新添加。
- 这与 Home Assistant 用一个或多个新设备替换设备的情况不同，例如，当它将一个设备按集成拆分为多个设备时。在这种情况下，触发器会继续工作。对于由集成提供的触发器（例如遥控器上的按钮按下），Home Assistant 使用该集成的替换设备。对于其他触发器（例如灯被打开），Home Assistant 继续使用旧设备。编辑器仍会打开，并在**设备**下显示哪个设备替换了旧设备。选择该设备并保存是可选的。它将触发器更新为直接引用新设备。
- 如果你使用**持续时间**（`for`）选项，重启或重新加载会取消正在运行的计时器。触发器仅在设备再次更改为新状态并保持完整持续时间后才会响应。

## 自己试试看

准备好测试了吗？前往 {% my automations title="**Settings** > **Automations & scenes**" %}，创建一个新自动化，并添加此触发器。保存自动化。然后执行你在**触发器**下选择的操作，例如按下遥控器上的按钮，以查看触发器的响应。

{% include triggers/more_examples.md %}

### 自动化：用遥控器按钮打开灯

当你按下 Zigbee 遥控器上的"打开"按钮时，此自动化会打开客厅的灯。

- **触发器**：设备
  - **设备**：客厅遥控器
  - **触发器**："打开"被按下
- **动作**：打开灯
  - **目标**：客厅（区域）

{% details "YAML example for a remote button" %}

<!-- Disable terminology test, because the ZHA domain key is lowercase. -->
<!-- textlint-disable terminology -->

{% example %}
automation: |
  alias: "Turn on living room lights with the remote"
  triggers:
    - trigger: device
      device_id: 5b8e1d4a7c0f3e6b9d2a5c8f1e4b7d0a
      domain: zha
      type: remote_button_short_press
      subtype: turn_on
  actions:
    - action: light.turn_on
      target:
        area_id: living_room
{% endexample %}

<!-- textlint-enable terminology -->

{% enddetails %}

### 自动化：用长按关闭一个楼层的所有灯

当你按住 Zigbee 遥控器上的"关闭"按钮时，此自动化会关闭一楼的所有灯。

- **触发器**：设备
  - **设备**：客厅遥控器
  - **触发器**："关闭"被持续按下
- **动作**：关闭灯
  - **目标**：一楼（楼层）

{% details "YAML example for a long press" %}

<!-- Disable terminology test, because the ZHA domain key is lowercase. -->
<!-- textlint-disable terminology -->

{% example %}
automation: |
  alias: "Turn off the ground floor lights with the remote"
  triggers:
    - trigger: device
      device_id: 5b8e1d4a7c0f3e6b9d2a5c8f1e4b7d0a
      domain: zha
      type: remote_button_long_press
      subtype: turn_off
  actions:
    - action: light.turn_off
      target:
        floor_id: ground_floor
{% endexample %}

<!-- textlint-enable terminology -->

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
