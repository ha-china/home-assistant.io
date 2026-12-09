---
description: 通过红外发射器控制 Gree 空调，并使用红外接收器接收来自 Gree 遥控器的命令的集成。
ha_release: '2026.10'
ha_domain: gree_infrared
---

**Gree Infrared** {% term integration %} 集成让您可以使用 Home Assistant 中先前配置的任意红外发射器来控制兼容的 Gree 空调。如果您还配置了红外接收器，它还可以保持实体同步，使实体跟随您使用实体 Gree 遥控器所做的更改。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到空调，但没有反馈通道来确认当前状态。因此该集成使用假定状态。它会记住最后已知的状态，并在重启后恢复该状态。

## 集成的使用方式

设置完成后，您可以像使用遥控器一样从 Home Assistant 控制 Gree 空调，并将其纳入您的自动化中。例如，您可以：

- 在睡前提前为卧室制冷。
- 当所有人离家时关闭空调，避免为空房子制冷。
- 当窗户打开时关闭空调。
- 继续使用实体遥控器。有了红外接收器，气候（climate）实体会跟随您用遥控器所做的更改。

## 支持的设备

该集成支持可通过标准 Gree 空调红外协议控制的兼容 Gree 空调。

Gree 生产以许多品牌名称销售的空调。以 Onida、Sinclair 等品牌销售的产品使用相同的红外协议，可与该集成配合使用。

## 前提条件

{% include integrations/infrared_controlled.md %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Infrared emitter:
  description: "用于向空调发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。此项为必填。"
Infrared receiver:
  description: "用于接收来自 Gree 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外接收器的实体。此项为可选，可使实体与实体遥控器保持同步。"
Supported modes:
  description: "您的空调支持的运行模式。至少选择 **Cool**、**Heat**、**Dry**、**Fan only** 和 **Auto** 中的一项。请查看您的遥控器或设备手册以了解支持哪些模式。并非所有 Gree 型号都支持制热。选择设备不具备的模式不会造成任何问题，空调只是不会响应它。"
{% endconfiguration_basic %}

## 重新配置集成

如果您更换了红外发射器、稍后添加了接收器，或者想更改空调的模式，您可以在不删除并重新添加集成的情况下更新设备。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 **Gree Infrared** 集成并选择它。
3. 在要更改的设备旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
4. 更改选项并选择 **Submit**。

与设置时相同的规则适用：必须提供红外发射器和至少一种支持的模式。如果您移除了接收器，实体将不再跟随实体遥控器。如果您移除了空调当前所处的模式，其气候实体将显示 **Off**，直到您选择另一种模式。

## 支持的功能

您设置的每个 Gree 空调设备都会创建一个气候实体和三个开关实体。

- **Gree AC**
  - **描述**：代表 Gree 空调，允许您使用红外命令控制它。
  - **支持的功能**：打开、关闭、设置 HVAC 模式、设置目标温度和设置风扇模式。
- **Turbo**
  - **描述**：启用或禁用强力模式（turbo mode），该模式以最大输出运行设备。
- **Panel light**
  - **描述**：打开或关闭前面板灯。显示在设备页面的 **Configuration** 下。
- **Xtra fan**
  - **描述**：启用或禁用额外风扇模式，以帮助去除盘管上的水分。Gree 遥控器将此按钮标记为 **X-Fan** 或 **Blow**。显示在设备页面的 **Configuration** 下。

这些开关的命名与 [Gree](/home-assistant/integrations/gree/) 集成保持一致，后者通过 Wi-Fi 控制相同的功能。

### 支持的模式

气候实体除了 **Off** 之外，还提供您在设置期间选择的模式。打开空调会恢复其上次所处的模式。

- **Cool**：制冷至设定温度。
- **Heat**：制热至设定温度。并非所有 Gree 空调型号都具备此功能。
- **Dry**：除湿模式。
- **Fan only**：仅送风，不制热或制冷。
- **Auto**：设备自动在制热和制冷之间选择。

### 风扇速度

- **Auto**：设备自动选择速度。
- **Low**：低风扇速度。
- **Medium**：中风扇速度。
- **High**：高风扇速度。

### 温度范围

支持的范围：16 °C 至 30 °C，步长 1 °C。

### 实体遥控器状态跟踪

如果您还有红外接收器实体（来自也能接收信号的 IR 发射器），您可以在设置期间选择它。选择后，该集成会解码来自实体 Gree 空调遥控器的信号并更新实体以保持一致，从而使模式、风扇速度、目标温度以及强力、面板灯和额外风扇开关保持同步。

## Gree Infrared 自动化示例

以下示例展示了如何自动化 Gree 空调。更多想法请参阅气候平台的[动作参考](/home-assistant/integrations/climate/#list-of-actions)。

{% include docs/paste_yaml_tip.md %}

### 自动化：睡前为卧室制冷

- **触发器**：时间：21:30
- **条件**：数值状态：**Home** 地理位置区域大于 0
- **动作**：设置恒温器目标温度
  - **目标**：Gree AC (`climate.gree_ac`)
  - **温度**：24
  - **HVAC 模式**：Cool

{% details "YAML example for cooling the bedroom before bedtime" %}

{% example %}
automation: |
  alias: "Cool the bedroom before bedtime"
  triggers:
    - trigger: time
      at: "21:30:00"
  conditions:
    - condition: numeric_state
      entity_id: zone.home
      above: 0
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.gree_ac
      data:
        # Use 75 instead if Home Assistant uses Fahrenheit.
        temperature: 24
        hvac_mode: cool
{% endexample %}

{% enddetails %}

### 自动化：窗户打开时关闭空调

- **触发器**：窗户打开
  - **目标**：卧室窗户 (`binary_sensor.bedroom_window`)
- **动作**：设置恒温器 HVAC 模式
  - **目标**：Gree AC (`climate.gree_ac`)
  - **HVAC 模式**：Off

{% details "YAML example for turning off the air conditioner when a window opens" %}

{% example %}
automation: |
  alias: "Turn off the air conditioner when the window opens"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.bedroom_window
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.gree_ac
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

## 已知限制

- 空调的气候实体和开关使用假定状态。Home Assistant 无法验证设备的实际状态，而是跟踪最后已知的状态。
- 即使启用了实体遥控器状态跟踪，接收器报告的也是遥控器发送的内容，而不是设备实际执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。
- 在空调关闭时更改目标温度或风扇速度会被记住而不是发送。它将在下一个打开设备的命令中应用。
- 使用实体遥控器状态跟踪时，来自遥控器的、针对您在设置期间未选择的模式的命令会被忽略，因此实体不会切换到它无法控制的模式。
- 每个 Gree 命令都携带设备的完整状态，因此操作一个实体也会重新发送其他实体的设置。打开或关闭开关会重新发送当前模式、目标温度和风扇速度，而更改气候实体会重新发送强力、面板灯和额外风扇设置。
- 在空调关闭时切换开关不会打开设备。发送的帧携带您更改的开关以及关闭状态。
- 已禁用的实体不会在重启后记住其对应的状态部分。如果您禁用气候实体，切换开关会以默认模式、目标温度和风扇速度发送关闭状态，这可能会关闭正在运行的设备。使用实体遥控器状态跟踪时，这种情况会持续到接收器接收到遥控器的下一个命令为止。如果您使用这些开关，请保持气候实体处于启用状态。

## 故障排除

### 使用实体遥控器时气候实体不更新

如果您使用 ESPHome `remote_receiver` 作为红外接收器，而按下实体 Gree 遥控器上的按钮时气候状态没有更新，则接收器可能正在将每个命令拆分为两个无法解码的信号。

Gree 协议将每个命令作为两个 IR 帧发送，帧之间有约 20.1 ms 的间隔。ESPHome `remote_receiver` 组件默认的 `idle` 超时为 10 ms，这会将该间隔视为传输结束，从而将命令拆分为两个单独的信号。

要解决此问题，请在您现有的 ESPHome `remote_receiver` 配置中，将 `idle` 设置为约 `25ms`，以便两个帧被捕获为单个信号：

```yaml
remote_receiver:
  idle: 25ms
```

### 空调不响应命令

如果气候实体在 Home Assistant 中发生了变化，但您的空调没有反应，则红外信号可能没有到达设备。请确保红外发射器对准设备的接收窗口，并且两者之间没有任何东西阻挡。更多步骤请参阅[设备不响应命令](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

如果设备对大多数命令有反应，但对某一种模式没有反应，则您的型号可能不具备该模式。请查看您的遥控器或设备手册。

### 报告问题

如果您需要报告问题，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到您的报告中。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
