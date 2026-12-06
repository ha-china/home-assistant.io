---
description: 关于如何在 Home Assistant 中集成 Venstar WiFi 温控器的说明。
ha_release: 0.62
ha_domain: venstar
---

**Venstar** {% term integration %} 允许您在 Home Assistant 中控制 [Venstar](https://www.venstar.com/) 温控器。
Venstar 温控器具有本地 API，无需依赖其 Skyport 云服务即可实现自动化。

目前支持并经过测试的温控器：

- ColorTouch T7900  
- ColorTouch T7850（不支持湿度控制）
- Explorer Mini T2000
- Explorer IAQ T3950

目前支持的功能：

- 当温控器处于相应模式时，设置制热/制冷温度。
- 更改温控器的运行模式（制热/制冷/关闭/自动）
- 打开/关闭风扇
- 读取和设置湿度水平及限制（仅限 T7900）
- 开启离家预设
- 开启保持模式预设
- 远程温度传感器
- 温控器警报（滤网更换等）
- 读取 IAQ 和 CO2 水平（仅限支持的设备，例如 T3950）
- 读取当前日程状态（早晨/白天/傍晚/夜间/未激活）

preset_mode 状态属性支持以下值：

- `none`：*启用*日程功能。
- `temperature`：*禁用*日程并无限期保持设定温度。
- `away`：将温控器置于离家模式

注意 - 请确保将您的温控器更新到最新固件。最初在固件 5.10 上测试，目前为 VH6.79。

### 启用本地 API

需要在温控器本身上启用本地 API 模式。无法通过 Venstar 移动应用或 Skyport 云服务启用。不同[系列](https://venstar.com/thermostats/)的温控器具体步骤有所不同：

- [ColorTouch](https://venstar.com/thermostats/colortouch/)
  - **Menu** > **WiFi** > **Local API Option** > **[Local API - ON](https://www.youtube.com/watch?v=kB_HcJ3kqCg&t=51s)**。

- [EXPLORER](https://venstar.com/thermostats/explorer/) / [EXPLORER IAQ](https://venstar.com/thermostats/explorer-iaq/)
  - 按 **SETUP**。
  - 反复按 **MODE**，直到看到 [LOCAL API](https://www.youtube.com/watch?v=HRmWFwfQAhU&t=276s)。
  - 按 **WARMER** 切换为 "ON"。
  - 按 **SETUP** 退出。

- [EXPLORER Mini](https://venstar.com/thermostats/explorermini/)
  - 同时按住 **MODE** + **FAN** 5 秒钟。
  - 反复按 **MODE**，直到看到 "API"。
  - 按 **WARMER** 切换为 "ON"。
  - 同时按 **MODE** + **FAN** 退出。

如果本地 API 在温控器上成功启用，当您在网页浏览器中访问其 IP 地址时，应该会看到一些基本的 API 信息：

```json
{"api_ver":7,"type":"commercial","model":"VYG-4800","firmware":"2.22.19"}
```

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的温控器的 IP 地址，例如 `192.168.1.32`。"
Username:
  description: "温控器的用户名。仅 ColorTouch 型号支持。"
Password:
  description: "温控器的密码。仅 ColorTouch 型号支持。"
PIN:
  description: "锁屏 PIN 码（如果您在温控器上启用了锁屏）。"
SSL:
  description: "与温控器通信时是否使用 HTTPS。仅 ColorTouch 型号支持。"
{% endconfiguration_basic %}

{% note %}
HTTPS、用户名和密码验证仅在 ColorTouch 温控器上可用。其他型号（如 Explorer Mini 和 Explorer IAQ）仅支持无验证的未加密 HTTP 连接。
{% endnote %}
