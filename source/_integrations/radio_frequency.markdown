---
description: 关于如何在 Home Assistant 中使用射频（radio frequency）实体的说明。
ha_release: 2026.5
ha_domain: radio_frequency
related:
  - docs: /connectivity/radio-frequency/
    title: 关于射频控制
  - docs: /connectivity/radio-frequency/#radio-frequency-remote-adapters
    title: 射频遥控适配器
  - docs: /integrations/#radio-frequency-controlled
    title: 用于射频控制设备的集成
  - url: https://esphome.io/projects/?type=irrf
    title: ESPHome 射频代理项目
  - url: https://esphome.io/components/ir_rf_proxy/
    title: ESPHome 射频代理组件
---

**射频（Radio Frequency）**{% term integration %}允许您使用 Home Assistant 向射频控制的设备发送命令，或接收来自射频遥控器的信号。该集成在以下组件之间充当抽象层：

- 射频遥控适配器（代理）硬件
- 通过集成射频遥控适配器来提供射频实体的集成（例如 [ESPHome](/home-assistant/integrations/esphome/) 或 [Broadlink](/home-assistant/integrations/broadlink/)）
- 设备专用集成（例如 [Honeywell String Lights](/home-assistant/integrations/honeywell_string_lights/) 或 [Novy Cooker Hood](/home-assistant/integrations/novy_cooker_hood/)）

本页面介绍**射频**集成。要了解有关射频控制的更多信息，请参阅[射频](/home-assistant/connectivity/radio-frequency/)。

您可以从 Home Assistant 控制射频控制的设备，而无需触碰手持遥控器。Home Assistant 也可以接收来自手持射频遥控器的信号。下图展示了如何通过集成实现这一点。

<p class='img'><img class='invertDark' src='/home-assistant/images/integrations/radio_frequency/radio-frequency-overview.png' alt="Diagram showing how the Radio Frequency integration connects device integrations to a radio frequency remote adapter through a remote adapter integration.">
射频集成如何通过遥控适配器集成将设备集成连接到射频遥控适配器。
</p>

射频{% term entity %}表示[射频发射器](/home-assistant/connectivity/radio-frequency/#radio-frequency-transmitter)或[射频接收器](/home-assistant/connectivity/radio-frequency/#radio-frequency-receiver)。

{% include integrations/building_block_integration.md %}

## 射频状态

射频实体没有 `on` 或 `off` 状态。它的{% term state %}是一个时间戳，显示该{% term entity %}最后一次活动的时间：

- 对于发射器，状态是最后一次发送射频命令的日期和时间。
- 对于接收器，状态是最后一次接收到射频信号的日期和时间。

Home Assistant 以 UTC 格式存储时间戳，例如 `2026-01-01T12:00:00.123+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，实体还可以具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

由于射频实体的{% term state %}是一个时间戳，因此每次使用该实体时它都会变化。这意味着您可以用它来跟踪发射器最后一次发送命令的时间，或接收器最后一次接收到信号的时间。对于发射器，**活动**还可以显示是哪个{% term integration %}或{% term action %}触发了传输。

## 设备类别

设备类别告诉 Home Assistant 射频实体是发射器还是接收器。Home Assistant 使用设备类别来选择图标和默认名称。

Home Assistant 会根据实体是发送还是接收射频信号自动设置设备类别。您无法更改设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变射频实体在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `transmitter`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

每一项都显示您在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。

- **射频发射器**（`transmitter`）：向射频控制的设备发送射频信号。
- **射频接收器**（`receiver`）：接收射频信号，例如来自手持遥控器的信号。
