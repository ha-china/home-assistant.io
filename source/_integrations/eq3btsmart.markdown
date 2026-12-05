---
description: 将 eQ-3 蓝牙智能温控器集成到 Home Assistant 的说明。
ha_release: 2024.5
ha_domain: eq3btsmart
---

**eQ-3 蓝牙智能温控器**{% term integration %}允许您将 eQ-3 蓝牙智能温控器集成到 Home Assistant 中。

当前功能支持设置温度，并借助 [eq3btsmart](https://github.com/eulemitkeule/eq3btsmart) 库控制所支持的模式。
由于设备本身不包含温度传感器（[了解更多](https://forum.fhem.de/index.php/topic,39308.15.html)），我们同时将目标温度报告为当前温度。

### 配对

eQ-3 蓝牙智能温控器设备的配对方式因连接方法和设备固件版本而异。

#### [ESPHome 蓝牙代理](https://esphome.io/components/bluetooth_proxy/)

对于低于 148 的固件版本，使用 ESPHome 蓝牙代理时无需额外配置。
从 148 版本开始，设备中的一个安全漏洞已被修复，现在需要输入配对码（passkey）。

要配置配对码，请在您的 ESPHome 蓝牙代理配置中添加以下内容：

```yaml
esp32_ble:
  io_capability: keyboard_only

ble_client:
  - mac_address: <MAC>
    id: my_eq3_thermostat
    auto_connect: true
    on_passkey_request:
      then:
        - ble_client.passkey_reply:
            id: my_eq3_thermostat
            passkey: <PIN code displayed on the thermostat. To display the PIN hold down the main button.>
```

更多信息请参阅 [ESPHome 文档](https://esphome.io/components/ble_client/#on_passkey_request)。

#### 其他

仅当固件版本高于 120 时才需要配对。<br>
在配置 Home Assistant 之前，您需要使用 `bluetoothctl` 将温控器与您的蓝牙适配器配对。

```bash
bluetoothctl
scan on
# Wait for the thermostat to show up and copy its MAC address
# Expected output: [NEW] Device 00:1A:23:27:F8:4E CC-RT-BLE
scan off
pair <MAC>
# Hold down the main button on the thermostat to display the PIN
# Enter the displayed PIN when prompted
trust <MAC>
disconnect <MAC>
exit
```

{% include integrations/config_flow.md %}
