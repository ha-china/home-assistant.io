---
description: 通过 ADS 接口将 Home Assistant 连接到 TwinCAT 设备。
ha_release: '0.60'
ha_domain: ads
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**ADS**（自动化设备规范）{% term integration %} 描述了一种与设备无关、与现场总线无关的接口，用于在运行 [TwinCAT](https://www.beckhoff.com/en-en/products/automation/twincat/) 的 [Beckhoff](https://www.beckhoff.com/) 自动化设备与其他实现该接口的设备之间进行通信。

Home Assistant 目前支持以下设备类型：

- [二元传感器](#binary-sensor)
- [灯](#light)
- [传感器](#sensor)
- [开关](#switch)
- [窗帘](#cover)
- [选择器](#select)
- [阀门](#valve)

<!-- omit in toc -->
## 配置

要启用 ADS，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
ads:
  device: "127.0.0.1.1.1"
  port: 801
```

{% configuration %}
device:
  description: 用于标识该设备的 AMS NetId。
  required: true
  type: string
port:
  description: 设备上运行 AMS 服务器的端口，通常为 801 或 851。
  required: true
  type: integer
ip_address:
  description: ADS 设备的 IP 地址；如果未设置，则使用设备 ID 的前 4 个字节。
  required: false
  type: string
{% endconfiguration %}

{% include integrations/actions.md %}

## 二元传感器

`ads` 二元传感器平台可用于监视 ADS 设备上的布尔值。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: ads
    adsvar: .boolean1
```

{% configuration %}
adsvar:
  description: 你希望在 ADS 设备上访问的变量名称。
  required: true
  type: string
name:
  description: 二元传感器在前端中的标识符。
  required: false
  type: string
device_class:
  description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，从而改变前端显示的设备状态和图标。
  required: false
  type: string
{% endconfiguration %}

## 灯

`ads` 灯平台允许你控制所连接的 ADS 灯。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
light:
  - platform: ads
    adsvar: GVL.enable_light
    adsvar_brightness: GVL.brightness
    adsvar_color_temp_kelvin: GVL.color_temp_kelvin
    min_color_temp_kelvin: 2700
    max_color_temp_kelvin: 6500
```

{% configuration %}
adsvar:
  required: true
  description: 用于打开灯的布尔变量名称。
  type: string
adsvar_brightness:
  required: false
  description: 控制亮度的变量名称。请在 PLC 侧使用无符号整数。
  type: string
adsvar_color_temp_kelvin:
  required: false
  description: 以开尔文为单位控制色温的变量名称。请在 PLC 侧使用无符号整数。
  type: string
min_color_temp_kelvin:
  required: false
  description: 最小色温（以开尔文为单位）。
  type: integer
  default: 2000
max_color_temp_kelvin:
  required: false
  description: 最大色温（以开尔文为单位）。
  type: integer
  default: 6500
name:
  required: false
  description: 灯在前端中的标识符。
  type: string
{% endconfiguration %}

## 传感器

`ads` 传感器平台允许读取 ADS 设备上数值变量的值。该变量的类型可以是 *BOOL*、*BYTE*、*INT*、*UINT*、*SINT*、*USINT*、*DINT*、*UDINT*、*WORD*、*DWORD*、*REAL* 或 *LREAL*。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ads
    adsvar: GVL.temperature
    unit_of_measurement: "°C"
    adstype: int
```

{% configuration %}
adsvar:
  required: true
  description: 你希望访问的变量名称。
  type: string
adstype:
  required: false
  description: "ADS 变量的数据类型。可能的值：`bool`、`byte`、`int`、`uint`、`sint`、`usint`、`dint`、`udint`、`word`、`dword`、`real` 和 `lreal`。"
  default: int
  type: string
name:
  required: false
  description: 传感器在前端中的标识符。
  type: string
factor:
  required: false
  description: 在 Home Assistant 中显示之前用于除以存储值的系数。
  default: 1
  type: integer
{% endconfiguration %}

*factor* 可用于实现固定小数位。例如，如果你希望显示带有两位小数的固定小数值，请将 *factor* 设置为 100。变量值 `123` 将显示为 `1.23`。

## 开关

`ads` 开关平台访问所连接 ADS 设备上的布尔变量。该变量通过其名称标识。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: ads
    adsvar: .global_bool
```

{% configuration %}
adsvar:
  required: true
  description: 你希望在 ADS 设备上访问的变量名称。
  type: string
name:
  required: false
  description: 开关在前端中的标识符。
  type: string
{% endconfiguration %}

## 窗帘

`ads` 窗帘平台允许你控制所连接的 ADS 窗帘。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
cover:
  - platform: ads
    name: Curtain master bed room
    adsvar: covers.master_bed_room_is_closed
    adsvar_open: covers.master_bed_room_open
    adsvar_close: covers.master_bed_room_close
    adsvar_stop: covers.master_bed_room_stop
    device_class: curtain
```

{% configuration %}
adsvar:
  required: true
  description: "返回窗帘当前状态的布尔变量名称（`true` 表示关闭）。"
  type: string
adsvar_position:
  required: false
  description: 返回窗帘当前位置的变量名称。请在 PLC 侧使用字节变量。
  type: string
adsvar_set_position:
  required: false
  description: 设置窗帘新位置的变量名称。请在 PLC 侧使用字节变量。
  type: string
adsvar_open:
  required: false
  description: 触发窗帘打开的布尔变量名称。
  type: string
adsvar_close:
  required: false
  description: 触发窗帘关闭的布尔变量名称。
  type: string
adsvar_stop:
  required: false
  description: 触发窗帘停止的布尔变量名称。
  type: string
name:
  required: false
  description: 窗帘在前端中的标识符。
  type: string
device_class:
  required: false
  description: 设置[设备类别](/home-assistant/integrations/cover/#device-class)，从而改变前端显示的设备状态和图标。
  type: device_class
{% endconfiguration %}

## 选择器

`ads` 选择器实体访问所连接 ADS 设备上的 ENUM（int）变量。该变量通过其名称标识。你必须在 TwinCAT PLC 中设置相应的 ENUM。建议使用从 `0` 开始的显式值。

```text
TYPE E_SampleA :
(
    e1 := 0,
    e2 := 1,
    e3 := 2,
);
END_TYPE
```

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
select:
  - platform: ads
    adsvar: MAIN.eMyEnum
    options:
      - "Off"
      - "Setup"
      - "Automatic"
      - "Manual"
      - "Guest"
      - "Error"
```

{% configuration %}
adsvar:
  required: true
  description: 你希望在 ADS 设备上访问的变量名称。
  type: string
options:
  required: true
  description: 可供选择的选项。
  type: string
name:
  required: false
  description: 选择器在前端中的标识符。
  type: string
{% endconfiguration %}

## 阀门

`ads` 阀门实体访问所连接 ADS 设备上的布尔变量。该变量通过其名称标识。

要使用你的 ADS 设备，首先需要设置你的 [ADS 中心](#configuration)，然后将以下内容添加到你的 {% term "`configuration.yaml`" %}
文件中：

```yaml
# Example configuration.yaml entry
valve:
  - platform: ads
    adsvar: MAIN.bValveControl
```

{% configuration %}
adsvar:
  required: true
  description: 你希望在 ADS 设备上访问的变量名称。
  type: string
name:
  required: false
  description: 阀门在前端中的标识符。
  type: string
{% endconfiguration %}
