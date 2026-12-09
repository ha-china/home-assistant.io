---
description: 有关如何将 iBeacon 设备集成到 Home Assistant 的说明。
ha_release: '2022.10'
ha_domain: ibeacon
---

{% include integrations/config_flow.md %}

iBeacon 是一种支持蓝牙的设备，通过广播标识符来宣告其位置。例如，附着在垃圾桶上的 iBeacon 可用于判断垃圾桶是在车库里还是在街上。Home Assistant 可以估算 iBeacon 设备与最近的蓝牙适配器之间的距离。

一旦通过用户界面添加了该集成，并且 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已启用且正常工作，iBeacon 设备就会在被发现时自动检测并添加。

iBeacon 设备通过以下数据的组合进行跟踪：

- UUID（通用唯一标识符）是一个 128 位的标识符，同一物理位置的所有 iBeacon 通常设置为相同的值。
- Major 是一个整数，用于区分具有相同 UUID 的 iBeacon。
- Minor 是一个整数，用于区分具有相同 UUID 和 Major 值的 iBeacon。
- MAC 地址（具有随机化 MAC 地址的设备除外）

建议按照类似以下的方案来设置您的 iBeacon：

- uuid=UUID major=1000 minor=1000 楼下前厅
- uuid=UUID major=1000 minor=1001 楼下浴室
- uuid=UUID major=2000 minor=1001 楼上主卧
- uuid=UUID major=2000 minor=1002 楼上客卧
- uuid=UUID major=3000 minor=1000 阁楼

不支持 Major 和 Minor 值不稳定的 iBeacon 设备。当系统从具有固定 MAC 地址的 iBeacon 设备上，针对同一 UUID 观察到十（10）个或更多不同的 Major 和 Minor 值时，会自动移除这些 Major 和 Minor 值不稳定的 iBeacon 设备。

为避免大量临时设备涌入您的系统，系统不会为不广播其名称的信标自动创建 iBeacon 设备。

要明确允许一组 UUID 即使设备名称为空也添加，请通过集成选项进行添加。

{% include integrations/option_flow.md %}

## 将 iBeacon 视为“离开”

由于系统设置和 iBeacon 固件等各种因素的影响，iBeacon 不会立即被标记为“离开”。这可能需要几分钟时间。

## 固定 MAC 地址

具有固定 MAC 地址的 iBeacon 会为每个 UUID、Major、Minor 和 MAC 地址组合获得自己的一组实体，从而实现基于每个物理设备的距离和存在检测。在这种设置下，只要不超过五个设备，允许多个 iBeacon 广播相同的 UUID、Major 和 Minor 组合。

## 随机化 MAC 地址

一旦集成发现相同的 UUID、Major 和 Minor 组合来自 10 个或更多 MAC 地址，具有随机化 MAC 地址的 iBeacon 将被合并为一组实体。这允许基于最后一次上报的数据进行距离和存在检测。使用随机化 MAC 地址时，只能有一个设备广播该唯一的 UUID、Major 和 Minor 组合。

## 传感器

该集成默认会创建一个估算距离（Estimated Distance）传感器。此估算距离假设射频条件完美且 iBeacon 与蓝牙适配器之间有视线通路。估算距离通常仅有助于判断 iBeacon 是在适配器的紧邻范围、附近还是远处。如果系统有多个适配器，则由对 iBeacon 具有最佳 RSSI 值的适配器上报距离。由于这可能会变化，在考虑距离时务必检查 source 属性。

要让估算距离传感器正常工作，在大多数情况下，需要在供应商的应用程序中进行校准。将设备放置在距蓝牙适配器 1 米的视线范围内，读取以 dBm 为单位的信号强度，并将其填入设备应用程序的相应字段中。

## 已知可正常工作的设备

- [Blue Charm Beacons BC-U1-USB-Powered-MultiBeacon](https://bluecharmbeacons.com/product/bluetooth-ble-ibeacon-bc-u1-multibeacon-usb-powered/)
- [Blue Charm Beacons BC011-MultiBeacon](https://bluecharmbeacons.com/product/bluetooth-ble-multi-beacon-bc011/)
- [Blue Charm Beacons BC021-MultiBeacon](https://bluecharmbeacons.com/product/bluetooth-ble-ibeacon-bc021-multibeacon-with-button-trigger-and-motion-sensor/)
- Blue Charm Beacons BC037G-GeoPattern-iBeacon（已停产）
- Blue Charm Beacons BC037S-SmoothPattern-iBeacon（已停产）
- Blue Charm Beacons BC08-MultiBeacon（已停产）
- Blue Charm Beacons BC037G-GeoPattern-iBeacon（已停产）
- Blue Charm Beacons BC037S-SmoothPattern-iBeacon（已停产）
- [Blue SLIM ID](https://elainnovation.com/en/catalogue/blue-slim-id-en/)
- DX-CP35：开箱即用。应用程序允许进行额外的配置更改
- [Feasycom FSC-BP103B](https://www.feasycom.com/product/fsc-bp103b/)
- [Feasycom FSC-BP104D](https://www.feasycom.com/product/fsc-bp104d/)
- [Feasycom FSC-BP106](https://www.feasycom.com/fsc-bp106)
- [Feasycom FSC-BP108](https://www.feasycom.com/product/fsc-bp108b/)
- [MikroTik TG-BT5-IN](https://mikrotik.com/product/tg_bt5_in)（不支持角度或冲击等附加传感器）
- [NRF51822 iBeacon](https://www.aliexpress.com/item/32826502025.html)
- [NRF52810 iBeacon](https://www.aliexpress.com/item/1005003211033416.html)
- [Pawscout Tag](https://pawscout.com/shop/pawscout-tag/)
- [SwiftFinder](https://www.amazon.com/dp/B089MD5NP7)（需要先与手机配对，之后才会开始每分钟发送一次信号，否则它将保持休眠状态）
- [Teltonika EYE Teltonika EYE Sensor](https://teltonika-gps.com/products/accessories/sensors-beacons/eye)（不支持加速度计、温度和湿度等附加传感器）

## 自动化示例

```yaml
alias: "The black trash can has left the building"
triggers:
  - trigger: state
    entity_id: sensor.black_trash_bin_estimated_distance
    to: "unavailable"
    for:
      hours: 0
      minutes: 5
      seconds: 0
  - trigger: numeric_state
    entity_id: sensor.black_trash_bin_estimated_distance
    for:
      hours: 0
      minutes: 5
      seconds: 0
    above: 20
actions:
  - action: notify.notify
    data:
      message: "The black trash can has left the building"
      title: "The black trash can has left the building"
```
