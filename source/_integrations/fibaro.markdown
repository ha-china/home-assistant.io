---
description: 在 Home Assistant 中设置 Fibaro Home Center 和 Yubii Home 的说明。
ha_release: 0.83
ha_domain: fibaro
---

**Fibaro** {% term integration %} 允许您将 Home Assistant 连接到 Fibaro Home Center、Nice Yubii Home 或 Zooz Z-Box Hub，从而实现对已连接设备的控制和监控，以及场景的执行。Home Assistant 使用本地连接连接到集线器。

## 支持的集线器型号

Fibaro Home Center 2、Home Center Lite、Home Center 3、Home Center 3 Lite、Nice Yubii Home、Yubii Home Pro 和 Zooz Z-Box Hub。

## 功能

1. 控制连接到集线器的设备并同步设备的状态（支持哪些设备及其功能请参见各平台）。
2. 在配置 Fibaro 集成时会自动添加实体（entity），当 Fibaro 集线器中的设备发生变化后，Home Assistant 重启时也会自动添加。
3. 支持多个集线器。
4. 可以激活在 Fibaro 集线器中定义的场景。
5. 使用事件实体，基于设备上的按钮按下事件来触发您的 Home Assistant 自动化（automation）。

{% include integrations/config_flow.md %} 

{% tip %}

建议为您的 Fibaro 控制器分配一个静态 IP 地址。这样可以确保其 IP 地址不会改变，因此即使控制器重启后使用了不同的 IP 地址，您也无需更改 `url`。有关如何设置的详细信息，请参阅路由器的说明书。如果您需要 Fibaro 的 MAC 地址，请查看设备底部的标签。

{% endtip %}

## 支持的平台

- Binary sensor
- Climate
- Cover
- Event
- Light
- Lock
- Scene
- Sensor
- Switch

## 故障排除

### 在 Z-Wave 设备上启用事件

事件平台使用 Z-Wave 设备发送的中央场景事件。
对于开关设备，这可以开箱即用。

对于带有用于连接开关的开关或输入端的继电器设备，您通常需要更改 Z-Wave 参数“Scenes sent”，因为这些事件默认通常是禁用的。
