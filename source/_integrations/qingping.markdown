---
description: 将 Qingping 设备集成到 Home Assistant 的说明。
ha_release: 2022.9
ha_domain: qingping
---

**Qingping** {% term integration %} 让您可以通过低功耗蓝牙（Bluetooth Low Energy）直接监测 [Qingping](https://qingping.co/) 环境传感器。无需云账户或网关：设备会广播其读数，Home Assistant 被动监听。

## 使用场景

- **空气质量**：将 Air Monitor Lite 的 CO₂、PM2.5 和 PM10 读数与自动化结合，为房间通风并保持颗粒物浓度处于较低水平。
- **乐器存储**：使用 LEE GUITARS Thermo-Hygrometer 追踪乐器的温度和湿度，并在条件超出安全范围时收到提醒。
- **占用与出入**：使用 Motion & Ambient Light Sensor 和 Door/Window Sensor 实现基于人体存在的灯光控制以及开门通知。
- **多房间气候**：在多个房间放置 Temp RH 监测器，并在仪表盘上一目了然地比较各房间的环境状况。

## 支持的设备

- [Air Monitor Lite](https://www.qingping.co/air-monitor-lite/overview)（CGDN1）
- [Alarm Clock](https://www.qingping.co/bluetooth-alarm-clock/overview)（CGD1）
- [BT Clock Lite](https://www.qingping.co/bluetooth-clock/overview)（CGC1）
- [CO2 Temp RH](https://www.qingping.co/co2-temp-rh-monitor/overview)（CGP22C）
- [Door/Window Sensor](https://www.qingping.co/door-window-sensor/overview)（CGH1）
- [LEE GUITARS Thermo-Hygrometer](https://www.qingping.co/lee-guitars-thermo-hygrometer/overview)（CGM1）
- [Motion & Ambient Light Sensor](https://www.qingping.co/motion-light-sensor/overview)（CGPR1）
- [Temp RH M](https://www.qingping.co/temp-rh-monitor/overview#mi)（CGG1、CGG3）
- [Temp RH Pro E](https://www.qingping.co/temp-rh-monitor-pro-e/overview)（CGF1W）
- [Temp & RH Monitor Pro](https://www.qingping.co/temp-rh-monitor-pro-s/overview)（CGP23W）
- Qingping Temp RH Baro（CGP1W）

## 前提条件

此集成需要可正常工作的 [Bluetooth](/home-assistant/integrations/bluetooth/) 设置，可以是本地蓝牙适配器，也可以是 [ESPHome 蓝牙代理](/home-assistant/integrations/esphome/)。

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成启用并正常工作，Qingping 集成将自动发现设备。

## 支持的功能

### 传感器

所有设备都提供以下诊断传感器：

- **电池**：设备电池电量百分比。
- **信号强度**：蓝牙信号强度（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）。

根据型号不同，设备还提供以下传感器：

- **温度**和**湿度**：温度和相对湿度（CGDN1、CGD1、CGC1、CGM1、CGG1、CGG3、CGF1W、CGP23W、CGP1W、CGP22C）。
- **气压**：大气压力（CGP1W）。
- **二氧化碳**：CO₂ 浓度，单位为 ppm（CGDN1、CGP22C）。
- **PM2.5** 和 **PM10**：颗粒物浓度，单位为 µg/m³（CGDN1）。
- **照度**：环境光照水平（CGPR1）。

### 二元传感器

根据型号不同，设备还提供以下二元传感器（binary sensor）：

- **运动**：检测到运动（CGPR1）。
- **光照**：检测到环境光（CGPR1）。
- **门**：门或窗处于打开状态（CGH1）。
- **问题**：门被长时间敞开（CGH1）。

## 示例

在以下示例中，请将实体名称替换为您自己设备的名称。

### 当 CO₂ 水平过高时开启通风

```yaml
automation:
  - alias: Ventilate when CO₂ is high
    triggers:
      - trigger: numeric_state
        entity_id: sensor.co2_temp_rh_1234_carbon_dioxide
        above: 1000
        for:
          minutes: 5
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.ventilation
```

### 当门被敞开时收到通知

```yaml
automation:
  - alias: Door left open
    triggers:
      - trigger: state
        entity_id: binary_sensor.door_window_sensor_1234_door
        to: "on"
        for:
          minutes: 10
    actions:
      - action: notify.notify
        data:
          message: The door has been open for 10 minutes
```

## 数据更新

设备通过蓝牙广播发送其读数，Home Assistant 被动监听这些广播。仅支持蓝牙的设备即使使用电池供电，也至少每隔几秒发送一次广播。带 Wi-Fi 的设备在通过 USB 供电时大约每秒广播一次。该集成不会轮询，也从不连接设备，因此不会有数据离开您的网络，设备电池也不会因 Home Assistant 而耗尽。每当收到新的广播时，{% term Entities %} 就会更新。

使用电池供电的带 Wi-Fi 设备会通过让无线电大部分时间保持关闭来节省电量，仅在计划的网络连接时间前后进行广播。它们的更新会成批到达，且间隔可能更长。一旦设备被检测到，其实体将保留最后一个值而不会变为不可用，并在下一次广播时恢复更新。若要通过蓝牙获得稳定的更新，请让这些设备保持 USB 供电。

## 已知限制

该集成是被动的且只读的。它会报告设备广播的数值，但无法更改设备设置、报警阈值或显示内容。这些功能需要使用 Qingping 应用。

默认设备名称来自蓝牙广播。您可以在 Home Assistant 中更改显示名称，但该集成无法更改设备广播的名称。

## 故障排除

### 未发现设备

请确保设备已唤醒并正在广播，您的蓝牙适配器或代理在设备信号范围内，并且 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成已设置且正常工作。如果设备带有 Wi-Fi 且使用电池供电，请将其接入电源，或长按设备上的按钮进入配对模式：此时设备将快速广播约 30 秒，即可被发现。

### 数值停止更新

设备会通过暂停广播来节省电量；实体会保留最后一个值，并在下一次广播到达时恢复更新。如果设备带有 Wi-Fi 且使用电池供电，请将其接入电源以获得稳定的更新。如果数值长时间保持不变，请检查设备电池。

### 运动或门事件延迟

事件会在下一次广播中送达，因此几秒钟的短暂延迟是正常的。较长的间隔通常意味着设备超出了信号范围。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
