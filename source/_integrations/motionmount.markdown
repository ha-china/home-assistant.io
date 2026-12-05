---
description: 将 Vogel's MotionMount 集成到 Home Assistant 的说明。
ha_release: 2024.1
ha_domain: motionmount
---

**Vogel's MotionMount** {% term integration %} 允许您控制来自 Vogel's 的 [TVM 7675 Pro](https://www.vogels.com/p/tvm-7675-pro-motorized-tv-wall-mount-black) SIGNATURE MotionMount 的位置。

此集成使用您的 MotionMount 的以太网（IP）连接。无法通过 RS-232 连接进行连接。

它提供有关支架当前位置的信息，并允许设置新位置。

一个用例是根据是否有人在积极观看来调整电视的位置。MotionMount 提供一个 HDMI 连接来监测电视是否已打开，并据此将其移动到预设位置或上次已知位置。然而，如果您还使用电视播放背景音乐，您可能不希望 MotionMount 伸出。通过使用人体存在传感器检查是否真的有人在电视前，您可以确保 MotionMount 仅在电视被积极观看时才伸出。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 设备的主机名或 IP 地址，例如：`192.168.1.2`。
Port:
  description: 设备的 TCP 端口。默认为 23。只有在您完全确定它不应该是 23 时才更改此设置。
PIN:
  description: 用户级别的 PIN 码（如果已在设备上配置）。
{% endconfiguration_basic %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}

## 数据更新

MotionMount 会将新数据推送到集成。
唯一的例外是预设。对预设的更改通过 {% term polling polled %} 获取，默认每 60 秒一次。

## 已知限制

此集成不提供配置 MotionMount 的功能。
所有设置（包括配置预设）都应通过 MotionMount 应用程序完成。

仅支持 IP 连接。不支持通过 RS-232 或低功耗蓝牙（Bluetooth Low Energy）进行连接。

## 支持的设备

支持以下设备：

- TVM 7675 Pro（带 Pro 扩展的 SIGNATURE MotionMount）

## 不支持的设备

*不*支持以下设备：

- TVM 7675（不带 Pro 扩展的 SIGNATURE MotionMount）
- TVM 7355（NEXT MotionMount）

## 支持的功能

### 实体

#### 传感器

- **Moving（移动中）**
  - **描述**：指示 MotionMount 是否正在移动。

- **Error Status（错误状态）**
  - **描述**：MotionMount 的错误状态。
    - None（无）：没有错误。
    - Motor（电机）：与电机通信出现问题。
    - HDMI CEC：与电视通信出现问题。请检查 HDMI 线缆。
    - Obstruction（障碍物）：MotionMount 检测到障碍物并停止移动。
    - TV Width Constraint（电视宽度限制）：MotionMount 检测到电视移动得离墙壁太近并停止移动。
    - Internal（内部）：存在内部错误。请参考 MotionMount 应用程序获取支持。

#### 数字（Number）

- **Extension（伸出量）**
  - **描述**：MotionMount 当前距离墙壁的伸出量。

- **Turn（旋转）**
  - **描述**：MotionMount 当前的旋转角度。

#### 选择（Select）

- **Presets（预设）**
  - **描述**：如果 MotionMount 位于某个预设位置，则显示相应的预设。
        可以选择任意预设，将 MotionMount 移动到该预设位置。

## 故障排除

### 无法连接到设备

1. 确保设备已通电。
2. 确保设备与 Home Assistant 连接到同一网络。
3. 确保 MotionMount 的 IP 地址配置正确。
    - 如有疑问，请按住重置按钮约 5 秒钟以执行网络重置。
      - **结果**：LED 将开始缓慢闪烁。这表明网络配置正在重置为使用 DHCP。
      - **重要**：不要按住重置按钮太久（约 10 秒）。按住按钮 10 秒或更长时间将启动恢复出厂设置。恢复出厂设置时 LED 会快速闪烁。
