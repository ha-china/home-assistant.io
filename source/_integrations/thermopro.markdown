---
description: 将 ThermoPro 设备集成到 Home Assistant 的说明。
ha_release: 2022.9
ha_domain: thermopro
---

将 [ThermoPro](https://buythermopro.com/) 设备集成到 Home Assistant。

## 支持的设备

- [TP357 蓝牙室内温湿度计](https://buythermopro.com/products/tp357-bluetooth-hygrometer-thermometer)
- [TP358 蓝牙室内温湿度计](https://buythermopro.com/products/tp358-bluetooth-indoor-thermometer-hygrometer)
- [TP359 蓝牙室内温湿度计](https://buythermopro.com/products/tp359-bluetooth-indoor-hygrometer-thermometer)
- [TP393 蓝牙室内温湿度计](https://device.report/manual/3622300)
- [TP960 TempSpike 蓝牙肉类温度计](https://buythermopro.com/products/tp960-tempspike-bluetooth-meat-thermometer)
- [TP962 Twin TempSpike 蓝牙肉类温度计](https://buythermopro.com/products/tp962-twin-tempspike-bluetooth-meat-thermometer)
- [TP970 TempSpike Plus 蓝牙肉类温度计](https://buythermopro.com/products/tp970-tempspike-plus-bluetooth-meat-thermometer)

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，ThermoPro 集成将自动发现设备。

{% include integrations/config_flow.md %}

## 按钮

这些{% term actions %}允许通过 Home Assistant 为支持的设备（TP358、TP393）设置时间。

### 按钮 `Set Date&Time`

将目标设备的日期和时间设置为系统时间，采用 24 小时制。
该设备能够显示 12 小时制（上午/下午），但目前尚未实现此设置。

例如，以下自动化每天设置一次温度计的日期时间。

```yaml
mode: single
triggers:
  - trigger: time
    at: "03:03:03"
conditions: []
actions:
  - action: button.press
    target:
      entity_id: button.tp_358_xxxx_your_device_set_date_time
    data: {}
```
