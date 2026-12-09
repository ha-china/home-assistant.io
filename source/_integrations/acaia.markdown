---
description: 关于如何将您的 Acaia 智能咖啡秤集成到 Home Assistant 的说明。
ha_release: 2024.12
ha_domain: acaia
---

**Acaia** {% term integration %} 允许您通过 Home Assistant 控制 [Acaia](https://acaia.co/) 秤。

如果您的机器位于 Home Assistant 主机的蓝牙范围内，并且 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已完全加载，秤应会被自动发现。如果您要手动配置该设备，则需要在设置过程中开启秤的电源。

集成设置完成后，Home Assistant 将每 15 秒尝试连接一次您的秤。这意味着在您开启秤与 Home Assistant 连接到它之间有时会存在小的延迟。由于秤仅在没有设备连接时运行自身的自动关机计时器，因此保持永久连接可防止其自行关机。使用 **空闲断开超时** 选项可更改此行为。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "作为您秤的蓝牙设备。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Idle disconnect timeout:
  description: "重量无变化达到该分钟数后，Home Assistant 会断开与秤的连接，以便秤可以自行关机。设置为 `0`（默认值）则保持连接。"
{% endconfiguration_basic %}

## 可用的平台与实体

### 二元传感器

- **计时器运行中**：秤上的计时器当前是否正在运行

### 按钮

- **去皮**：对秤进行去皮。
- **重置计时器**：重置计时器。如果计时器正在运行，它将继续运行。
- **启动/停止计时器**：根据计时器当前是否正在运行来启动或停止计时器。不会重置计时器，而是继续计时。

### 传感器

- **电池**：秤的当前电池电量。
- **体积流量**：在冲煮过程中计算当前流量（单位：mL/s）。
- **重量**：秤当前显示的重量。

## 支持的设备

以下设备已成功通过此集成进行测试：

- Lunar
- Pyxis
- Pearl
- Pearl S

如果您已成功使用其他 Acaia 型号测试此集成，请通过完善本文档或在 GitHub 中提交 issue 来告知我们。

## 可能的用例

此集成可与智能咖啡机的集成结合使用，例如 [La Marzocco 集成](/home-assistant/integrations/lamarzocco/)。
当在 Pyxis 或 Lunar 上冲煮而无法看到显示屏时，它也可用于在辅助显示屏上显示重量。

## 自动化

从这些自动化示例开始。

### 冲煮开始时去皮并启动计时器

{% details "示例 YAML 配置" %}


```yaml
alias: "Start timer on scale"
description: "When a brew starts on the machine, the following actions are started: tare, reset the timer, and start the timer on the scale."
triggers:
  - trigger: state
    entity_id:
      - binary_sensor.lm001234_brewing_active
    to: "on"
    from: "off"
actions:
  - action: button.press
    target:
      entity_id: button.lunar_tare
  - action: button.press
    target:
      entity_id:
        - button.lunar_reset_timer
  - action: button.press
    target:
      entity_id:
        - button.lunar_start_stop_timer
```

{% enddetails %}

## 让秤自动关机

Acaia 秤仅在没有设备通过蓝牙连接到它们时运行其自动关机计时器。默认情况下，Home Assistant 始终保持连接，因此秤永远不会自行关机，即使在不使用时电池也会耗尽。

要更改此行为，请将 **空闲断开超时** 选项设置为若干分钟。一旦重量在该时长内未发生变化，Home Assistant 就会断开连接并让秤保持独立，直至其自行关机。当秤再次开启后，它会在大约 15 秒内重新连接。

如果您想在秤自行关机之前再次使用它，请将其关闭超过 30 秒后再重新开启。重新加载集成也会重新连接它。

## 已知限制

- 当此集成已为您的设备配置后，您将无法使用官方应用，因为同一时间仅支持一个连接。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排查

{% details "设备未被发现或找到" %}

请确保您的秤已开启并处于 Home Assistant 实例的蓝牙范围内。如果您的实例距离太远，[ESPHome Bluetooth Proxies](https://esphome.io/components/bluetooth_proxy/) 是扩大范围的绝佳方式。开启 acaia 集成中的调试设置并检查您的日志。
{% enddetails %}
