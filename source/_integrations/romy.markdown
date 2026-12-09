---
description: 将您的 ROMY 扫地机器人与 Home Assistant 集成。
ha_release: 2024.2
ha_domain: romy
---

**ROMY** {% term integration %} 允许您控制您的 [ROMY](https://www.romyrobot.com) 扫地机器人。

此集成目前支持以下型号：

- ROMY C5
- ROMY L6 Performance
- ROMY L6 Animal

{% include integrations/config_flow.md %}

## 动作列表

ROMY 提供一个吸尘器实体（entity）。
要在自动化或脚本中控制它，请使用通用的[吸尘器动作](/home-assistant/integrations/vacuum/#list-of-actions)，并选择您的 ROMY 吸尘器作为目标。

在 ROMY 吸尘器上，[开始清扫](/home-assistant/actions/vacuum.start/)动作会启动或继续一次清扫运行。

ROMY 支持以下[风速](/home-assistant/actions/vacuum.set_fan_speed/)值：

- `default`
- `auto`
- `high`
- `intensive`
- `normal`
- `silent`
- `super_silent`

## 集成实体

ROMY 将添加以下传感器。

二进制传感器：

- **尘盒已安装**：如果尘盒已插入则为 True。
- **机器人已停靠**：如果机器人已停靠则为 True。
- **水箱已安装**：如果水箱已安装则为 True（仅适用于带湿式清洁功能的 ROMY）。
- **水箱为空**：如果水箱为空且需要注水则为 True（仅适用于带湿式清洁功能的 ROMY）。

传感器：

- **电池电量**：以百分比表示的电池电量。
- **RSSI**：Wi-Fi 信号强度。
- **尘盒脏污程度**：尘盒脏污传感器的原始数值（并非每台 ROMY 都有）。
- **总清扫时间**：机器人累计清扫的小时数。
- **总清扫次数**：清扫运行的总次数。
- **总清扫面积**：机器人已清扫的总面积（m²）。
- **总行驶距离**：机器人已行驶的总距离（m）。

## 故障排除

### 本地 HTTP 界面密码

您必须先使用密码启用本地界面。该密码以二维码（QR Code）形式印在机器人内部尘盒正下方的标签上。

### ROMY 机器人接口协议

可从 [romy-robot-interface-protocol](https://www.romyrobot.com/en-AT/romy-robot-interface-protocol) 下载。
