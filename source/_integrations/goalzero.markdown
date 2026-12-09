---
description: 将 Goal Zero Yeti 集成到 Home Assistant 的说明
ha_release: 0.116
ha_domain: goalzero
---

这个 **Goal Zero Yeti** {% term integration %} 会从支持 Wi-Fi 的 [Goal Zero Yeti](https://www.goalzero.com) 拉取数据。

{% include integrations/config_flow.md %}

## 集成实体

每个添加的配置条目都会创建以下二进制传感器（binary sensor）：

- **Backlight（背光）**：指示背光当前是否开启。
- **App Online（应用在线）**：指示移动应用是否正在被使用。
- **Charging（充电中）**：显示电池当前是否正在充电。
- **Input Detected（检测到输入）**：显示设备是否检测到电源输入。

还会创建以下开关（switch）：

- **12V Port Status（12V 端口状态）**：指示 12V 电源端口当前是否开启。
- **USB Port Status（USB 端口状态）**：指示 USB 电源端口当前是否开启。
- **AC Port Status（AC 端口状态）**：指示 AC 电源端口当前是否开启。

还会创建以下传感器（sensor）：

- **Watts In（输入功率）**：显示输入的瓦数。
- **Amps In（输入电流）**：显示输入的安培数。([默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity))
- **Watts Out（输出功率）**：显示输出的瓦数。
- **Amps Out（输出电流）**：显示输出的安培数。(默认禁用)
- **WH Out（输出瓦时）**：显示输出的瓦时数。(默认禁用)
- **WH Stored（已存储瓦时）**：显示当前存储的瓦时数。
- **Volts（电压）**：显示电池的电压。(默认禁用)
- **State of Charge Percent（电量百分比）**：显示当前的电池电量百分比。
- **Temperature（温度）**：显示电池温度。
- **Time to Empty/Full（充满/耗尽时间）**：根据当前使用情况，以分钟为单位显示耗尽或充满所需的剩余时间。当电池没有活动时显示 -1。
- **Wi-fi Strength（Wi-Fi 信号强度）**：显示设备与所连接接入点之间的 Wi-Fi 信号强度。
- **Total Run Time（总运行时间）**：设备的总运行时间。(默认禁用)
- **Wi-Fi SSID**：设备所连接的 Wi-Fi 网络。(默认禁用)
- **IP Address（IP 地址）**：设备的 IP 地址。(默认禁用)
