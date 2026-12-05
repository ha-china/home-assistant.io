---
description: 将远程 Raspberry Pi 的 GPIO 功能集成到 Home Assistant 的说明。
ha_release: 0.94
ha_domain: remote_rpi_gpio
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Raspberry Pi Remote GPIO** {% term integration %} 是 Home Assistant 中所有相关 GPIO 平台的基础。有关各平台的配置，请查看它们对应的章节。

远程 Raspberry Pi 以及运行 Home Assistant 的控制计算机都必须经过配置才能运行 `remote_rpi_gpio`，详情请参阅[配置远程 GPIO](https://gpiozero.readthedocs.io/en/stable/remote_gpio.html)。遗憾的是，由于 [pigiod 缺乏支持](https://github.com/joan2937/pigpio/issues/586)，目前无法在远程 Raspberry Pi 5 主机上使用此设置。

请注意，对于虚拟环境，您可能需要在启动环境时设置一个环境变量来指定引脚工厂（pin factory），例如：

`Environment = GPIOZERO_PIN_FACTORY=pigpio PIGPIO_ADDR=YOUR_RPi_IP_ADDRESS`

## 二进制传感器

`remote_rpi_gpio` 二进制传感器 {% term integration %} 允许您读取远程 [Raspberry Pi](https://www.raspberrypi.org/) 的 GPIO 传感器值。

要在您的安装中使用远程 Raspberry Pi 的 GPIO，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: remote_rpi_gpio
    host: IP_ADDRESS_OF_REMOTE_PI
    ports:
      11: PIR Office
      12: PIR Bedroom
```

{% configuration %}
host:
  description: 远程 Raspberry Pi 的 IP 地址。
  required: true
  type: string
ports:
  description: 使用的端口列表。
  required: true
  type: map
  keys:
    "port: name":
      description: 端口号（BCM 模式引脚编号）及对应名称。
      required: true
      type: string
invert_logic:
  description: 如果为 `true`，则反转输出逻辑。
  required: false
  type: boolean
  default: "`false`（高电平有效）"
pull_mode:
  description: >
    要使用的内部上拉/下拉电阻类型。
    选项有 `UP`（上拉电阻）和 `DOWN`（下拉电阻）。
    上拉默认为低电平有效，下拉默认为高电平有效。可以通过 invert_logic 进行调整。
  required: false
  type: string
  default: "`UP`"
{% endconfiguration %}

有关 GPIO 布局的更多详情，请访问维基百科关于 Raspberry Pi 的[文章](https://en.wikipedia.org/wiki/Raspberry_Pi#J8_header_and_general_purpose_input-output_(GPIO))。

## 开关

`remote_rpi_gpio` 开关平台允许您控制[远程 Raspberry Pi](https://www.raspberrypi.org/) 的 GPIO。

要在您的安装中使用远程 Raspberry Pi 的 GPIO，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: remote_rpi_gpio
    host: IP_ADDRESS_OF_REMOTE_PI
    ports:
      11: Fan Office
      12: Light Desk
```

{% configuration %}
host:
  description: 远程 Raspberry Pi 的 IP 地址。
  required: true
  type: string
ports:
  description: 使用的端口数组。
  required: true
  type: list
  keys:
    port:
      description: 端口号及对应名称（GPIO 编号）。
      required: true
      type: [integer, string]
invert_logic:
  description: 如果为 true，则将输出逻辑反转为低电平有效。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

有关 GPIO 布局的更多详情，请访问维基百科关于 Raspberry Pi 的[文章](https://en.wikipedia.org/wiki/Raspberry_Pi#J8_header_and_general_purpose_input-output_(GPIO))。

{% note %}
请注意，由 Home Assistant 管理的引脚应专属于 Home Assistant 使用。
{% endnote %}

一个常见的问题是：端口（port）指的是什么？这个数字是实际的 GPIO 编号，而不是引脚编号。
例如，如果一个继电器连接到引脚 11，那么它的 GPIO 编号是 17。

```yaml
# Example configuration.yaml entry
switch:
  - platform: remote_rpi_gpio
    host: 192.168.0.123
    ports:
      17: Speaker Relay
```

### 故障排除

如果您收到诸如 `gpiozero.exc.BadPinFactory: Unable to load any default pin factory!` 的错误，请尝试将 `GPIOZERO_PIN_FACTORY` 环境变量从 `pigpio` 改为 `mock`，因为这可以解决一个[已知问题](https://forums.raspberrypi.com/viewtopic.php?p=1417922)。
