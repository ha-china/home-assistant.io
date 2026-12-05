---
description: 介绍如何将使用 Midea 协议的设备接入 Home Assistant。
ha_release: 2026.8
ha_domain: midea
---

**Midea** {% term integration %} 集成让您可以监控和控制使用 Midea 协议的家用电器，并通过本地网络与它们直接通信。由于 Midea 也为许多其他品牌代工生产家电，此集成不仅适用于以“Midea”品牌销售的设备，也适用于使用相同协议的贴牌设备。

所有控制和状态更新均在本地完成。在设置过程中，您需要选择一个受支持的云服务提供商，它仅在需要时用于获取协议 V3 设备进行本地连接所需的 token 和 key。如果您已拥有这些凭据，可以手动输入并完全跳过云端。设置完成后，集成将仅与本地网络上的设备通信。

## 使用场景

- 当温度升高时自动启动 Midea 空调或热泵，待房间降温后自动停止，让房间保持舒适。
- 当窗户或门未关闭时关闭温控设备以节省能源，待房间重新封闭后再开启。
- 通过按计划运行 Midea 除湿机或加湿器，或根据其他传感器报告的湿度，将地下室或卧室的湿度维持在目标值。
- 将 Midea 风扇、灯具和浴室主控加入基于人体存在或时间的自动化中，让您走进房间前一切就绪。
- 跟踪滤网寿命、水箱水位和能耗等诊断数据，并在滤网需要清洁或水箱需要清空时收到通知。

## 支持的设备

Home Assistant 支持以下设备类型：

- **Air Box**（空气盒子）
- **Air Conditioner**（空调）
- **Air Purifier**（空气净化器）
- **Bathroom Master**（浴室主控）
- **Clothes Dryer**（干衣机）
- **Dehumidifier**（除湿机）
- **Dish Sterilizer**（餐具消毒柜）
- **Dishwasher**（洗碗机）
- **Electric Heater**（电暖器）
- **Electric Oven**（电烤箱）
- **Electric Pressure Cooker**（电压力锅）
- **Electric Rice Cooker**（电饭煲）
- **Electric Slow Cooker**（电炖锅）
- **Electric Water Heater**（电热水器）
- **Fan**（风扇）
- **Fresh Air Appliance**（新风设备）
- **Front Load Washer**（滚筒洗衣机）
- **Gas Stove**（燃气灶）
- **Gas Water Heater**（燃气热水器）
- **Heat Pump Water Heater**（热泵热水器）
- **Heat Pump Wi-Fi Controller**（热泵 Wi-Fi 控制器）
- **Heat Pump**（热泵）
- **Humidifier**（加湿器）
- **Integrated Ceiling Fan**（集成吊扇）
- **Light**（灯具）
- **MDV Wi-Fi Controller**（MDV Wi-Fi 控制器）
- **Microwave Oven**（微波炉）
- **Microwave Steam Oven**（微波蒸烤一体机）
- **Range Hood**（油烟机）
- **Refrigerator**（冰箱）
- **Sink Dishwasher**（水槽洗碗机）
- **Toaster**（烤面包机）
- **Toilet**（智能马桶）
- **Top Load Washer**（波轮洗衣机）
- **Water Drinking Appliance**（饮水设备）

{% warning %}

此集成要求设备使用协议 V1、V2 和 V3。
它基于 **API v1**，而部分新设备基于 **API v2**。

{% endwarning %}

{% include integrations/config_flow.md %}

该集成提供自动发现和手动配置两种方式。

{% configuration_basic %}
  name:
    description: 设备的名称。
  appliance code:
    description: 设备的代码。需要从手机应用中获取。
  type:
    description: 设备的类型。请参见上方列表。
  ip_address:
    description: 设备的 IP 地址。
  port:
    description: 设备的 TCP/IP 端口。
  protocol:
    description: 设备的协议版本。可以是 V1、V2 或 V3。
  model:
    description: 设备的型号。需要从手机应用中获取。
  subtype:
    description: 设备的子类型。需要从手机应用中获取。
  token:
    description: 设备的 token。需要从手机应用中获取。
  key:
    description: 设备的 key。需要从手机应用中获取。
{% endconfiguration_basic %}

## 数据更新

当设备的所有主要功能发生变化时，集成会将更新推送到 Home Assistant。

## 支持的功能

**Midea** {% term integration %} 集成提供以下实体：

- 二进制传感器：门、人体移动、灰尘已满、盐、水箱已满等。
- 按钮（Button）
- 温控（Climate）
- 风扇（Fan）
- 加湿器（Humidifier）
- 灯（Light）
- 数字（Number）
- 选择（Select）
- 传感器（Sensor）：各种诊断传感器。
- 开关（Switch）
- 时间（Time）
- 热水器（Water heater）

## 示例

### 窗户或门打开时关闭温控

在窗户打开时对房间进行制热或制冷会浪费能源。使用此蓝图，当窗户或门打开时关闭 Midea 温控设备，待一切重新关闭后再开启。

{% blueprint_example blueprint="midea/midea_turn_off_climate_on_window_open.yaml" %}

### 房间过热时制冷

使用此蓝图，当温度传感器读数超过阈值时启动 Midea 空调制冷，待房间降温后停止。

{% blueprint_example blueprint="midea/midea_cool_room_when_too_warm.yaml" %}

## 已知限制

此集成要求设备使用协议 V1、V2 和 V3。
它基于 **API v1**，而部分新设备基于 **API v2**。

## 故障排除

### 设备无法设置

#### 现象

在设置过程中，Home Assistant 报告无法连接到设备。

#### 说明

Midea 设备通常一次只接受一个本地连接，且协议 V3 设备需要有效的 token 和 key。如果其他应用已连接到设备，或 token 和 key 缺失或不正确，设置将失败。

#### 解决方法

1. 关闭 Midea 手机应用或任何其他与设备进行本地通信的工具，然后重试。
2. 手动添加设备时，请确保 token 和 key 与从手机应用中获取的一致，并且协议版本正确。
3. 确认设备已通电，并且与 Home Assistant 处于同一网络中。

### 设备一段时间后变为不可用

#### 现象

之前正常工作的设备显示为不可用。

#### 说明

设备的 IP 地址很可能在 DHCP 租约续期后发生了变化。

#### 解决方法

1. 如果设备与 Home Assistant 在同一局域网（LAN）中，本地发现会在一分钟后自动找到新地址。请稍候，或从 {% my integrations title="**设置** > **设备与服务**" %} 中重新加载集成条目。
2. 如果设备位于独立的局域网中，发现广播无法到达它。请通过重新配置集成条目手动更新地址，并为设备分配 DHCP 租约保留或固定 IP 地址，以避免再次发生。

### 部分实体或功能缺失

#### 现象

设备已设置成功，但您期望的某些控件或传感器不可用。

#### 说明

创建的实体取决于设备类型、型号以及设备报告的功能。基于 API v2 的设备仅受部分支持。

#### 解决方法

1. 确保设置时输入的设备型号和子类型正确无误。
2. 查看[支持的设备列表](#supported-devices)，确认您的设备类型。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
