---
description: 有关如何将您的 NuHeat Signature 温控器集成到 Home Assistant 中的说明。
ha_release: 0.61
ha_domain: nuheat
---

**NuHeat** {% term integration %} 让您可以从 [NuHeat](https://www.nuheat.com/) 控制您已连接的 [NuHeat Signature](https://www.nuheat.com/products/thermostats/signature-thermostat) 地暖温控器。

目前 Home Assistant 支持以下设备类型：

- Climate（温控）

## 前提条件

首先，您需要登录 [MyNuHeat.com](https://mynuheat.com/) 并选择您的温控器，以获取温控器的数字序列号或 ID。

{% include integrations/config_flow.md %}

## 概念

NuHeat 温控器支持以下关键概念。

`target temperature`（目标温度）是设备试图达到的温度。目标温度要么由温控器中编程的时间表（`auto mode`，自动模式）决定，也可以被覆盖。当目标温度由 Home Assistant 设置时，温控器将保持该温度，直到恢复时间表。

## 属性

NuHeat 温控器提供以下属性：`name`、`temperature_unit`、`current_temperature`、`target_temperature`、`current_hold_mode`、`current_operation`、`operation_list`、`min_temp` 和 `max_temp`。

### 属性 `name`

返回 NuHeat 温控器的名称。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 字符串 | 温控器的名称

### 属性 `temperature_unit`

返回温控器使用的温度单位。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 字符串 | 温度单位的名称

### 属性 `current_temperature`

返回温控器测量的当前温度。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 整数 | 当前测量的温度

### 属性 `target_temperature`

当温控器不处于自动运行模式时，返回温控器的目标温度。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 整数 | 目标温度

### 属性 `preset_mode`

返回当前的温度保持状态（如果有）。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 字符串 | 例如 'temperature'、'temporary_temperature' 或 'auto'

### 属性 `hvac_action`

返回温控器当前的 HVAC 模式。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 字符串 | 'heat'、'idle'

### 属性 `preset_modes`

返回可用预设模式的列表。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 字符串列表 | 可用的预设模式

### 属性 `min_temp`

返回温控器支持的最低温度。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 整数 | 支持的最低温度

### 属性 `max_temp`

返回温控器支持的最高温度。

| 属性类型 | 描述 |
| ---------------| ----------- |
| 整数 | 支持的最高温度

## 在自动化中使用温控器

要通过自动化或脚本控制 NuHeat 温控器，请使用 climate 动作，并选择您的 NuHeat climate 实体（entity）作为目标。

可用动作包括：

- [**设置温控器 HVAC 模式**](/home-assistant/actions/climate.set_hvac_mode/)：将温控器设置为 `auto` 或 `heat` 模式。
- [**设置温控器预设模式**](/home-assistant/actions/climate.set_preset_mode/)：设置时间表保持模式。可用的预设模式有 `Run Schedule`、`Temporary Hold` 和 `Permanent Hold`。
- [**设置温控器目标温度**](/home-assistant/actions/climate.set_temperature/)：设置目标地面温度。

要在自动化或脚本中使用这些动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下，选择您的 NuHeat climate 实体。
6. 从该目标显示的动作中，选择您要使用的温控器动作。
7. 设置必填字段。
8. 选择 **Save**。

NuHeat 温控器没有关闭模式。要停止主动加热，请将温控器设置为其最低温度并使用 `heat` HVAC 模式。这会使温控器进入 `Permanent Hold`（永久保持）状态，除非需要防冻保护，否则将停止加热。
