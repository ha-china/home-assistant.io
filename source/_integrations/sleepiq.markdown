---
description: 关于如何在 Home Assistant 中集成 SleepIQ 床垫的说明。
ha_release: 0.29
ha_domain: sleepiq
---

**SleepIQ** {% term integration %} 集成（integration）可让你通过 [SleepIQ by SleepNumber](https://www.sleepnumber.com/pages/sleepiq-sleep-tracker) 集成你的 SleepNumber 床垫。

## 前提条件

使用此集成（integration）需要拥有 [SleepIQ](https://sleepiq.sleepnumber.com/) 账户。

{% include integrations/config_flow.md %}

## 支持的设备类型

目前 Home Assistant 支持以下平台，具体取决于床垫的功能：

- 二进制传感器 - 查看每侧的占用情况
- 按钮 - 校准床垫
- 按钮 - 停止气泵
- 灯 - 控制受支持型号上的灯光
- 数字 - 查看/设置床架的执行器位置
- 数字 - 查看/设置每侧的软硬度
- 数字 - 查看/设置每侧的偏好软硬度
- 选择 - 选择床架预设位置
- 选择/数字 - 设置足部加热模式和超时时间
- 选择/数字 - 设置核心气候加热/制冷模式和超时时间
- 传感器 - 查看每侧的压力
- 传感器 - 查看床垫每侧昨晚的睡眠评分、睡眠时长（在床时间）、就寝时间、醒来时间、平均心率、平均呼吸频率和心率变异性
- 传感器 - 查看每侧昨晚的安睡、翻身、离床和入睡所需时长
- 开关 - 切换隐私模式
- 开关 - 在受支持的床垫上为每侧切换 Responsive Air（自动调节软硬度）

## 注意事项

- 如果你使用基于 DNS 的广告拦截器（如 Pi-hole），在 Home Assistant 中配置此项时可能需要暂时禁用它。
- Sleep Number 床垫会与 **sleepnumber.com** 上的端点以及 AWS Firehose 数据收集服务 **firehose.us-east-1.amazonaws.com** 进行通信。
