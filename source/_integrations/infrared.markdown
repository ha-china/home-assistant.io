---
description: 如何在 Home Assistant 中使用红外实体的说明。
ha_release: 2026.4
ha_domain: infrared
related:
  - docs: /connectivity/infrared/
    title: 关于红外控制
  - docs: /connectivity/infrared/#infrared-remote-adapters
    title: 红外遥控适配器
  - docs: /integrations/#infrared-controlled
    title: 用于红外受控设备的集成
  - url: https://esphome.io/projects/?type=irrf
    title: ESPHome 红外与射频代理项目
  - url: https://esphome.io/components/ir_rf_proxy/
    title: ESPHome 红外与射频代理组件
---

**红外** {% term integration %} 允许你使用 Home Assistant 向红外受控设备发送命令，或从红外遥控器接收信号。该集成充当以下组件之间的抽象层：

- 红外遥控适配器（代理）硬件
- 通过集成红外遥控适配器来提供红外实体的集成（例如 [ESPHome](/home-assistant/integrations/esphome/) 或 [SMLIGHT SLZB](/home-assistant/integrations/smlight/)）
- 设备专用集成（例如 [LG Infrared](/home-assistant/integrations/lg_infrared/) 或 [Samsung Infrared](/home-assistant/integrations/samsung_infrared/)）

本页介绍 **红外** 集成。要详细了解红外控制，请参阅[红外](/home-assistant/connectivity/infrared/)。

你无需触碰手持遥控器，即可从 Home Assistant 控制红外受控设备。你也可以将手持遥控器发出的信号发送到 Home Assistant。下图展示了这如何通过各项集成实现。

<p class='img'><img class='invertDark' src='/home-assistant/images/integrations/infrared/infrared-overview.png' alt="示意图：红外集成如何通过遥控适配器集成，将设备集成连接到红外遥控适配器。">
红外集成如何通过遥控适配器集成，将设备集成连接到红外遥控适配器。
</p>

红外 {% term entity %} 表示一个[红外发射器](/home-assistant/connectivity/infrared/#infrared-emitter)或一个[红外接收器](/home-assistant/connectivity/infrared/#infrared-receiver)。

{% include integrations/building_block_integration.md %}

## 红外状态

红外实体没有 `on` 或 `off` 状态。它的 {% term state %} 是一个时间戳，显示该 {% term entity %} 上次处于活动状态的时间：

- 对于发射器，状态是上次发送红外命令的日期和时间。
- 对于接收器，状态是上次接收到红外信号的日期和时间。

Home Assistant 以 UTC 存储该时间戳，例如 `2026-01-01T12:00:00.123+00:00`。Home Assistant 界面会以你本地的日期和时间格式显示它。

此外，该实体还可以具有以下状态。每一项先显示界面中的标签，随后是存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

由于红外实体的 {% term state %} 是一个时间戳，因此每次使用该实体时它都会变化。这意味着你可以用它来跟踪发射器上次发送命令的时间，或接收器上次接收到信号的时间。日志簿还可以显示有关哪个 {% term integration %} 或哪个 {% term action %} 触发了该红外事件的上下文信息。

## 设备类别

设备类别告诉 Home Assistant 某个红外实体是发射器还是接收器。Home Assistant 使用设备类别来选择图标和默认名称，并在[红外遥控适配器列表](/home-assistant/connectivity/infrared/#viewing-your-infrared-remote-adapters)中显示每个适配器的类型。

Home Assistant 会根据实体是发送还是接收红外信号自动设置设备类别。你无法更改设备类别。

### 自动化与模板中的设备类别

- 自动化：设备类别不会改变红外实体在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `emitter`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

每一项先显示你在 Home Assistant 界面中看到的名称，随后是 Home Assistant 存储的设备类别。

- **红外发射器**（`emitter`）：向红外受控设备发送红外信号。
- **红外接收器**（`receiver`）：接收红外信号，例如来自手持遥控器的信号。

## 故障排查

有关红外控制的问题，例如设备不响应命令，请参阅[红外控制故障排查](/home-assistant/connectivity/infrared/#troubleshooting)。
