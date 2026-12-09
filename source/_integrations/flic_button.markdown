---
title: Flic
description: 通过蓝牙将 Flic 智能按钮连接到 Home Assistant。
ha_categories:
  - buttons_remotes
ha_release: 2026.11
ha_iot_class: Local Push
ha_config_flow: true
ha_domain: flic_button
ha_platforms:
  - event
  - number
ha_integration_type: device
ha_quality_scale: bronze
ha_codeowners:
  - '@50ButtonsEach'
ha_bluetooth: true
---

**Flic** {% term integration %} 允许你通过低功耗蓝牙（BLE）将 [Flic](https://flic.io/) 智能按钮连接到 Home Assistant。Flic 按钮是无线按钮，可通过按下、双击、长按、滑动手势和旋转来触发自动化。

例如，你可以将 Flic 按钮放在床头柜上，按一下即可关闭所有灯光；在前门旁贴一个按钮来启动你的“离家”例程；或者使用 Flic Twist 通过转动旋钮来调暗客厅灯光。

## 支持的设备

支持以下 Flic 设备：

- Flic 2：由 CR2032 纽扣电池供电的单按钮设备。它支持按下、双击和长按动作。
- Flic Duo：由 CR2032 纽扣电池供电的双按钮设备（一个大按钮和一个小按钮）。它支持按下、双击、长按、滑动手势（向左、向右、向上和向下），以及按住按钮时旋转。
- Flic Twist：由两节 AAA 电池供电的旋转旋钮，具有 12 个物理档位位置。它支持按下、双击、长按和旋转。旋转行为可通过按下旋转模式选项进行配置。

## 先决条件

- 运行 Home Assistant 的设备上有一个可用的[蓝牙](/home-assistant/integrations/bluetooth)适配器。
- Flic 按钮必须处于配对模式。要进入配对模式，请确保按钮当前未连接到任何设备，然后按住按钮 6 秒；如果按钮是全新的或已恢复出厂设置，则按住 1.5 秒。按钮最多可在配对模式中保持 30 秒。

{% include integrations/config_flow.md %}

## 配置选项

配置选项仅适用于 Flic Twist 设备。要访问这些选项，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择你的 Twist 设备对应的 Flic 条目，然后选择 **配置**。

{% configuration_basic %}
Push twist mode:
  description: "控制按住按钮并旋转旋钮时会发生什么。**Default** 会触发 twist 和 push-twist 增加及减少事件，这些事件会在边界处停止。**Continuous** 的行为与 **Default** 类似，但数值会循环环绕而不是停止。**Selector mode** 会触发旋转和选择器变化事件，因此旋钮的行为类似于具有不同位置的选择器。更改此选项会重新加载集成，这会改变 Twist 提供的实体和事件类型。"
{% endconfiguration_basic %}

## 支持的功能

**Flic** 集成提供以下实体。

### 事件

- **Button**
  - **描述**：为按钮上的每个动作触发一个事件。
  - **适用于**：Flic 2 和 Flic Twist。
  - **事件类型**：**Single push**、**Double push**、**Hold**、**Down** 和 **Up**。
  - **备注**：Flic Twist 会根据按下旋转模式添加事件类型。**Default** 和 **Continuous** 会添加 **Twist incremented**、**Twist decremented**、**Push-twist incremented** 和 **Push-twist decremented**。**Selector mode** 会添加 **Rotated clockwise**、**Rotated counter-clockwise** 和 **Selector changed**。

- **Big button**
  - **描述**：为大按钮上的每个动作触发一个事件。
  - **适用于**：Flic Duo。
  - **事件类型**：**Single push**、**Double push**、**Hold**、**Down**、**Up**、**Swipe left**、**Swipe right**、**Swipe up**、**Swipe down**、**Rotated clockwise** 和 **Rotated counter-clockwise**。

- **Small button**
  - **描述**：为小按钮上的每个动作触发一个事件。
  - **适用于**：Flic Duo。
  - **事件类型**：与 **Big button** 相同的事件类型。

### 数值

- **Twist position**
  - **描述**：旋钮的旋转位置，范围为 0 到 100%。设置该值会更改 Twist 跟踪的位置，其 LED 环会在你下次转动旋钮时显示该位置。
  - **适用于**：处于 **Default** 模式的 Flic Twist。

- **Push-twist position**
  - **描述**：按住按钮期间累计的旋转位置，范围为 0 到 100%。
  - **适用于**：处于 **Default** 模式的 Flic Twist。
  - **备注**：与 **Twist position** 分开跟踪，因此两者不会相互影响。

- **Slot 1** 到 **Slot 12**
  - **描述**：十二个档位位置各自的旋转位置，范围为 0 到 100%。
  - **适用于**：处于 **Selector mode** 的 Flic Twist。
  - **备注**：每个槽位保留自己的值，因此转动旋钮只会更改当前选中的槽位。

在 **Continuous** 模式下，Twist 没有数值实体。在此模式下，其 LED 环显示旋钮的原始旋转，因此从 Home Assistant 设置的位置不会在设备上显示。

## 数据更新

Flic 按钮在事件发生时通过蓝牙立即将其推送到 Home Assistant，因此按下、长按和旋转都会立即报告。没有可配置的 {% term polling %} 间隔。

## 已知限制

Flic Twist 本身不存储其旋转位置。Home Assistant 保存该位置，并在每次连接时将其发送回按钮。如果你在按钮断开连接时转动旋钮，该移动不会被报告，并且按钮重新连接后，位置会恢复为 Home Assistant 最后一次看到的值。

电池电量和固件更新尚未公开。未来版本可能会添加更多功能。

## 故障排除

### 未发现按钮

在开始发现之前，请确保按钮处于配对模式。如果它已连接到其他设备，请先断开连接，然后按住按钮 6 秒；如果按钮是全新的或已恢复出厂设置，则按住 1.5 秒。将按钮靠近你的蓝牙适配器，然后重试。

### 配对失败

如果配对失败，请尝试以下操作：

1. 确保按钮未连接到任何设备。
2. 确保按钮仍处于配对模式。它会在 30 秒后退出配对模式，因此在重试之前请立即将其重新置于配对模式。
3. 将按钮移近蓝牙适配器。
4. 如果你看到“invalid signature”错误，该按钮可能不是正品 Flic 设备。
5. 如果仍然遇到问题，请尝试恢复出厂设置。取出并重新插入电池，然后在 5 秒内按住按钮 10 秒（Flic Duo 上的小按钮）。恢复出厂设置会移除所有配对。

### 按钮频繁断开连接

Flic 按钮使用 BLE，可能会在空闲时断开连接以节省电量。当按钮通过蓝牙进行广播时，集成会自动重新连接。如果断开连接频繁发生，请检查按钮是否在范围内，以及是否存在蓝牙干扰。

## 移除集成

此集成遵循标准集成移除流程。

{% include integrations/remove_device_service.md %}
