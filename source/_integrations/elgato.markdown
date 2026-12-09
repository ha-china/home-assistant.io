---
description: 如何将 Elgato Light 与 Home Assistant 集成的说明。
ha_release: 0.104
ha_domain: elgato
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**Elgato Light** {% term integration %} 集成可让您通过网络在本地控制 [Elgato](https://www.elgato.com/) LED 照明设备。Elgato Lights 专为直播主播、内容创作者和家庭工作室而设计，常用于 YouTube 和 Twitch 等平台。

此集成的用例包括：

- 当您的直播软件启动或停止时，自动开关工作室灯光。
- 根据一天中的时间调整亮度和色温。
- 将灯光用作视觉通知，例如在门铃按下或计时器结束时闪烁。
- 监测便携式 Key Light Mini 设备的电池电量。

## 支持的设备

以下 Elgato 照明设备已知受支持：

- [Elgato Key Light](https://www.elgato.com/en/key-light)
- [Elgato Key Light Air](https://www.elgato.com/en/key-light-air)
- [Elgato Key Light Mini](https://www.elgato.com/en/key-light-mini)
- [Elgato Ring Light](https://www.elgato.com/en/ring-light)
- [Elgato Light Strip](https://www.elgato.com/en/light-strip)

## 前提条件

您的 Elgato Light 必须已通电并连接到本地网络。在大多数情况下，该集成会自动发现网络上的设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Elgato Light 设备的主机名或 IP 地址。仅在手动添加设备时显示。通过 zeroconf 自动发现的设备无需任何输入即可添加。"
{% endconfiguration_basic %}

## 支持的功能

### 灯光

该集成为每个 Elgato Light 设备创建一个灯光实体（entity）。您可以控制：

- 开/关状态
- 亮度
- 色温
- 颜色（适用于支持颜色的设备，例如 Light Strip，会自动检测）

### 按钮

- **Identify**
  - **描述**：让 Elgato Light 短暂闪烁，以便您识别是哪个设备。也可用作视觉通知。
  - **实体类别**：配置

- **Restart**
  - **描述**：重启 Elgato Light 设备。
  - **实体类别**：配置

### 数字

- **Power-on brightness**
  - **描述**：灯光通电时使用的亮度，以百分比表示。仅在 **Power-on behavior** 设置为 **Use defaults** 时生效。
  - **实体类别**：配置

- **Power-on color temperature**
  - **描述**：灯光通电时使用的色温。仅在 **Power-on behavior** 设置为 **Use defaults** 时生效。对于配置为通电时显示颜色而非色温的灯光，将显示为未知。
  - **实体类别**：配置

### 选择

- **Power-on behavior**
  - **描述**：灯光重新通电时的行为。**Restore last state** 会将其恢复到断电前的状态。**Use defaults** 则应用存储的通电亮度和色温。

### 传感器

- **Battery**
  - **描述**：您的 Elgato Key Light Mini 的当前电池电量，以百分比表示。仅 Key Light Mini 可用。

- **Wi-Fi signal strength**
  - **描述**：与 Wi-Fi 网络连接的质量，以百分比表示。有助于排查经常不可用的设备。
  - **实体类别**：诊断

- **Wi-Fi RSSI**
  - **描述**：以 dBm 为单位的相同信号，即设备自身报告的单位。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
  - **实体类别**：诊断

### 开关

- **Studio mode**
  - **描述**：切换 Key Light Mini 的工作室模式。启用工作室模式后，设备将绕过电池，直接由电源适配器供电。仅 Key Light Mini 可用。

### 更新

- **Firmware**
  - **描述**：您的 Elgato Light 上的固件，以及 Elgato 当前为其发布的版本。安装大约需要一分钟，期间灯光会重启。
  - **实体类别**：配置

{% include integrations/actions.md %}

## 示例

### 直播软件启动时打开灯光

当 OBS（或任何其他直播软件）开始推流时，使用 OBS 集成提供的实体自动打开您的 Elgato Key Light：

```yaml
alias: "Turn on key light when streaming"
triggers:
  - trigger: state
    entity_id: binary_sensor.obs_streaming
    to: "on"
actions:
  - action: light.turn_on
    target:
      entity_id: light.elgato_key_light
    data:
      brightness_pct: 80
      color_temp_kelvin: 5600
```

### Key Light Mini 低电量通知

当 Key Light Mini 电池电量低于 20% 时发送移动设备通知：

```yaml
alias: "Key Light Mini low battery"
triggers:
  - trigger: numeric_state
    entity_id: sensor.elgato_key_light_mini_battery
    below: 20
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Key Light Mini"
      message: "Battery is below 20%."
```

## 数据更新

该集成每 10 秒通过本地网络轮询一次 Elgato Light 设备的当前状态。

## 已知限制

- 该集成通过本地网络与 Elgato Light 设备通信。如果设备无法访问，其实体将变为不可用。
- 颜色控制仅在支持该功能的设备上可用，例如 Light Strip。所有受支持的型号均支持色温和亮度。
- 电池电量传感器和工作室模式开关仅在 Key Light Mini 上可用，因为其他型号没有内置电池。
- 通电设置存储在设备本身上，因此即使灯光是通过墙壁开关而非 Home Assistant 打开的，这些设置同样生效。
- Elgato 不单独发布固件；固件随 Elgato Control Center 应用程序一起发布。Home Assistant 从 Elgato 发布的副本中读取固件，因此检查更新需要互联网连接。此集成的其他所有功能均完全在本地网络上运行。

## 故障排除

### 设置期间无法连接

如果您在设置期间看到“无法连接”错误，请验证：

1. Elgato Light 设备已通电并连接到您的网络。
2. 您在 **Host** 中输入的主机名或 IP 地址正确。
3. Home Assistant 可以在本地网络上访问该设备。

大多数 Elgato Lights 会通过 zeroconf 自动发现，因此很少需要手动设置。如果未发现设备，请检查您网络上的 zeroconf/mDNS 流量是否未被阻止。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
