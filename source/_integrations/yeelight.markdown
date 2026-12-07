---
description: Instructions on how to set up Yeelight Wifi devices within Home Assistant.
ha_release: 0.32
ha_domain: yeelight
---
**Yeelight** {% term integration %} 允许您通过 Home Assistant 控制您的 Yeelight Wi-Fi 灯泡。

Home Assistant 支持以下设备类型：

- **灯** - 用于支持灯具的 Yeelight 平台。
- **二进制传感器** - 用于支持二进制传感器的 Yeelight 平台。目前仅支持吸顶灯的夜灯模式传感器。

{% include integrations/config_flow.md %}

### 自定义效果

自定义效果只能通过 YAML 配置进行设置。要启用效果，可以使用 [light.turn_on](/actions/light.turn_on/) 动作。

可用的过渡类型有 `RGBTransition`、`HSVTransition`、`TemperatureTransition`、`SleepTransition`。

其中数组值如下所示：

- RGBTransition：[red, green, blue, duration, brightness]，其中 red/green/blue 为 0 到 255 之间的数字，duration 以毫秒为单位（最小值为 50），brightness 为过渡到的最终亮度（1-100，%）。
- HSVTransition：[hue, saturation, duration, brightness]，其中 hue 为 0 到 359 之间的数字，saturation 为 0-100，duration 以毫秒为单位（最小值为 50），brightness 为最终亮度（1-100，%）。
- TemperatureTransition：[temp, duration, brightness]，其中 temp 为 1700 到 6500 之间的最终色温，duration 以毫秒为单位（最小值为 50），brightness 为过渡到的最终亮度（1-100，%）。
- SleepTransition：[duration]，其中 duration 为效果持续时间的毫秒数（最小值为 50）。

有关过渡及其预期参数的更多信息，请参阅 [python-yeelight 文档](https://yeelight.readthedocs.io/en/stable/flow.html)。

```yaml
yeelight:
  custom_effects:
    - name: 'Fire Flicker'
      flow_params:
        count: 0
        transitions:
          - TemperatureTransition: [1900, 1000, 80]
          - TemperatureTransition: [1900, 2000, 60]
          - SleepTransition:       [1000]
```

### 完整配置

此示例展示了如何使用可选的配置选项。

```yaml
# Example configuration.yaml entry
yeelight:
  devices:
    192.168.1.25:
      name: Living Room
      transition: 1000
      use_music_mode: true
      save_on_change: true
  custom_effects:
    - name: 'Fire Flicker'
      flow_params:
        count: 0
        transitions:
          - TemperatureTransition: [1900, 1000, 80]
          - TemperatureTransition: [1900, 2000, 60]
          - SleepTransition:       [1000]
```

{% configuration %}
devices:
  required: false
  description: Yeelight 设备列表。
  type: map
  keys:
    host:
      description: 灯泡的主机名或 IP 地址。
      required: true
      type: map
      keys:
        name:
          description: 设备的友好名称。
          required: false
          type: string
        transition:
          description: 平滑过渡的持续时间（毫秒）。
          required: false
          type: integer
          default: 350
        use_music_mode:
          description: 启用音乐模式。
          required: false
          type: boolean
          default: false
        save_on_change:
          description: 当从 Home Assistant 更改时，将灯泡状态保存到其非易失性存储器中。
          required: false
          type: boolean
          default: false
        nightlight_switch_type:
          description: 添加另一个实体，用于控制夜灯模式（适用于支持的型号）。目前仅支持 `light`。它将创建 2 个灯实体，一个用于正常照明模式，另一个用于夜灯模式。两者互斥。
          required: false
          type: string
        model:
          description: "Yeelight 型号。可能的值有 `mono1`、`color1`、`color2`、`strip1`、`bslamp1`、`ceiling1`、`ceiling2`、`ceiling3`、`ceiling4`、`ceiling10`、`ceiling13`。此设置用于启用特定型号的功能，例如特定的色温范围。"
          required: false
          type: string
custom_effects:
  description: 要添加的自定义效果列表。请查看下面的示例。
  required: false
  type: map
  keys:
    name:
      description: 效果名称。
      required: true
      type: string
    flow_params:
       description: 效果的流参数。
       required: true
       type: map
       keys:
         count:
           description: 此流运行的次数（0 表示无限运行）。
           required: false
           type: integer
           default: 0
         action:
            description: 流结束后采取的动作。可以是 'recover'、'stay'、'off'。
            required: false
            type: string
            default: recover
         transitions:
           description: 该效果的过渡列表，请查看[示例](#custom-effects)。
           required: true
           type: list
{% endconfiguration %}

### 音乐模式

默认情况下，灯泡将每分钟的请求数限制为 60 次，启用音乐模式可以绕过此限制。在音乐模式下，灯泡会被命令连接回由 {% term integration %} 提供的套接字，并尝试保持连接打开，这在某些使用场景下可能不是所期望的。
**另请注意，处于音乐模式的灯泡在断开连接后不会将其状态更新为"不可用"，这可能导致 Home Assistant 出现延迟。处于音乐模式的灯泡在连接断开后，第一次可能也不会响应来自 Home Assistant 的命令。如果遇到此问题，请在前端将灯关闭再重新打开，一切将恢复正常。**

### 初始设置

{% important %}

在尝试通过 Home Assistant 控制您的灯之前，您必须先使用 Yeelight 应用设置灯泡（[Android](https://play.google.com/store/apps/details?id=com.yeelight.cherry)、[IOS](https://apps.apple.com/app/id977125608)）。
在灯泡属性中，您必须启用"局域网控制"（以前称为"开发者模式"）。局域网控制可能仅在灯泡安装了最新固件时才可用。固件可以在连接灯泡后在应用程序中更新。
确定您的灯泡 IP 地址（使用路由器、软件、ping 等）。
目前没有官方的方法来更改局域网模式。不过，可以在这里找到一些方法：
- [桌面应用](https://community.home-assistant.io/t/727360)
- 使用 python-miio 库的命令行工具：[1](https://community.home-assistant.io/t/312174)、[2](https://community.home-assistant.io/t/290404)、[3](https://github.com/vicirdek/yeelight-ctl)

{% endimportant %}

### 支持的型号

{% note %}
此 {% term integration %} 已经过测试，可与以下型号配合使用。如果您使用的是其他型号且可以正常工作，请告诉我们。
{% endnote %}

| 型号 ID   | 型号编号 | 产品名称                                     |
|------------|--------------|--------------------------------------------------|
| `mono`     | YLTD03YL     | Yeelight Serene 护眼台灯           |
| `mono1`    | YLDP01YL     | LED 灯泡（白光）                                 |
| ?          | YLDP05YL     | LED 灯泡（白光）- 第二代                |
| `color1`   | YLDP02YL     | LED 灯泡（彩色）                                 |
| `color1`   | YLDP03YL     | LED 灯泡（彩色）- E26                           |
| `color2`   | YLDP06YL     | LED 灯泡（彩色）- 第二代                |
| `color4`   | YLDP13YL     | LED 灯泡 1S（彩色）                              |
| `color4`   | YLDP04YL     | LED 灯泡 1S（彩色）                              |
| `color6`   | YLDP13AYL    | LED 灯泡 1S（彩色）                              |
| `colorb`   | YLDP005      | LED 灯泡（彩色）                                 |
| `colorc`   | YLDP004-A    | GU10 W1（彩色）                                  |
| `strip1`   | YLDD01YL     | 灯带（彩色）                               |
| `strip1`   | YLDD02YL     | 灯带（彩色）                               |
| ?          | YLDD04YL     | 灯带（彩色）                               |
| `strip6`   | YLDD05YL     | 灯带（彩色）                               |
| `bslamp1`  | MJCTD01YL    | 小米米家床头灯 - Wi-Fi 版！       |
| `bslamp1`  | MJCTD02YL    | 小米米家床头灯 II                     |
| `RGBW`     | MJDP02YL     | 米家 LED 智能台灯 - 白光和彩色 Wi-Fi 版|
| `lamp`     | MJTD02YL     | 小米米家台灯 Pro                       |
| `lamp1`    | MJTD01YL     | 小米米家智能 LED 台灯（无法自动发现，因为设备内存较小，不支持 mDNS） |
| `lamp9`    | YLCT03YL     | Yeelight Staria 床头灯 Pro                 |
| `lamp15`   | YLTD003      | Yeelight LED 屏幕挂灯 Pro                |
| `ceiling1` | YLXD01YL     | Yeelight 吸顶灯                           |
| `ceiling2` | YLXD03YL     | Yeelight 吸顶灯 - 青春版           |
| ?          | YLXD62YI     | Yeelight 吸顶灯（皎月 260）             |
| ?，可能是 `ceiling3` | YLXD04YL     | Yeelight 吸顶灯（皎月 450）   |
| `ceiling3` | YLXD05YL     | Yeelight 吸顶灯（皎月 480）             |
| `ceiling4` | YLXD02YL     | Yeelight 吸顶灯（皎月 650）             |
| `ceiling10`| YLDL01YL     | Yeelight 陨石吊灯                 |
| `ceiling13`| YLXD01YL     | Yeelight LED 吸顶灯                       |
| `ceil26`   | YLXD76YL     | Yeelight 吸顶灯 - 更新版 HomeKit 23w     |
| ?，可能是 `ceilb` | YLXD013-B    | Yeelight Arwen 吸顶灯 450C         |
| `ceilc`    | YLXD013-C    | Yeelight Arwen 吸顶灯 550C         |
| `ceilb`    | YLXD013      | Yeelight Arwen 吸顶灯 450S                |

{% include integrations/actions.md %}

## 故障排除

### 设备发现

Yeelight 设备使用非标准的 SSDP 搜索参数，因此设备不会显示在 **SSDP/UPnP 浏览器** 中。

如果您想查看网络中有哪些设备，可以使用 [`async-upnp-client` 库](https://pypi.org/project/async-upnp-client/)，然后运行以下命令：
```bash
upnp-client search \
    --target 239.255.255.250 \
    --target_port 1982 \
    --bind 0.0.0.0 \
    --search_target wifi_bulb
```

您也可以查看 **Zeroconf 浏览器** 或 **DHCP 浏览器**，它们可以正确检测到 Yeelight 设备。
