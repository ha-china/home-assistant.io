---
description: 在 Home Assistant 中集成蓝牙低功耗（Bluetooth low-energy）追踪的说明。
ha_release: 0.27
ha_domain: bluetooth_le_tracker
related:
  - docs: /docs/configuration/
    title: 配置文件
---

此 {% term integration %} 会在启动时以及以固定间隔发现新设备，并根据 interval_seconds 的值周期性地追踪蓝牙低功耗设备。无需将设备相互配对。

发现的设备会以 'BLE_' 作为设备 MAC 地址的前缀存储在 `known_devices.yaml` 中。

## 设置

此 {% term integration %} 需要启用并正常运行 [Bluetooth](/home-assistant/integrations/bluetooth) 集成。

## 配置

要在你的安装中使用蓝牙追踪器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bluetooth_le_tracker
```

{% configuration %}
track_new_devices:
  description: 是否默认追踪新发现的设备。
  required: false
  default: false
  type: boolean
track_battery:
  description: 集成是否应尝试读取被追踪设备的电池状态。
  required: false
  default: false
  type: boolean
track_battery_interval:
  description: "被追踪设备电池状态检查之间的最小间隔。每个间隔内最多检查一次电池状态。如果 `track_battery` 为 `false` 则忽略此项。接受时间段，例如 `\"01:00:00\"` 表示一小时，或嵌套在 `track_battery_interval` 下的映射，例如 `track_battery_interval:` 后在下一缩进行写 `days: 1`。"
  required: false
  default: "24:00:00"
  type: time
interval_seconds:
  description: 每次扫描新设备之间的秒数。
  required: false
  default: 12
  type: integer
{% endconfiguration %}

由于某些 BT LE 设备会定期更改其 MAC 地址，因此只有当新设备被看到 5 次后才会被发现。
某些 BTLE 设备（如健身追踪器）仅对其配对的设备可见。在这种情况下，BTLE 追踪器将无法看到该设备。

启用电池追踪可能会略微缩短电池续航，但由于每天最多只进行一次，因此应该不会察觉到。并非所有设备都提供电池状态信息；如果信息不可用，集成将只在启动时尝试一次。

有关其他配置变量，请查看[设备追踪器页面](/home-assistant/integrations/device_tracker/)。
