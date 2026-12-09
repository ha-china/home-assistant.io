---
description: 在 Home Assistant 中集成 aREST 的说明。
ha_release: 0.9
ha_domain: arest
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Home Assistant 目前支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

## 二进制传感器

`arest` 二进制传感器平台允许你从运行 [aREST](https://github.com/marcoschwartz/aREST) RESTful 框架的设备（如带有以太网/Wi-Fi 连接的 Arduino、ESP8266 和 Raspberry Pi）获取所有数据。

要在你的安装中使用 aREST 二进制传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: arest
    resource: http://IP_ADDRESS
    pin: 8
```

{% configuration %}
resource:
  description: 暴露 aREST API 的设备的 IP 地址和协议方案，例如 `http://192.168.1.10`。
  required: true
  type: string
pin:
  description: 要监控的引脚编号。
  required: true
  type: integer
name:
  description: 允许你覆盖设备的名称。默认使用设备中的 *name*。
  required: false
  type: string
{% endconfiguration %}

访问 URL `http://IP_ADDRESS/digital/PIN_NUMBER` 应该会在 JSON 响应中以 `return_value` 的形式返回该引脚的状态。

```bash
$ curl -X GET http://192.168.0.5/digital/9
{"return_value": 0, "id": "office1", "name": "Office", "connected": true}
```

受上述命令启发，引脚 9 的示例如下所示：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: arest
    resource: http://192.168.0.5/digital/9
    pin: 9
    name: Office
```

{% note %}
此传感器不适用于快速的状态变化，因为变化很可能发生在两个更新周期之间。
{% endnote %}

## 传感器

`arest` 传感器平台允许你从运行 [aREST](https://github.com/marcoschwartz/aREST) RESTful 框架的设备（如带有以太网/Wi-Fi 连接的 Arduino、ESP8266 和 Raspberry Pi）获取所有数据。

要在你的安装中使用支持 aREST 的设备，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: arest
    resource: https://IP_ADDRESS
    monitored_variables:
      temperature:
        name: temperature
    pins:
      A0:
        name: Pin 0 analog
```

{% configuration %}
resource:
  description: "暴露 aREST API 的设备的 IP 地址和协议方案，例如 `https://192.168.1.10`。"
  required: true
  type: string
name:
  description: 允许你覆盖设备的名称。
  required: false
  default: aREST sensor
  type: string
pins:
  description: 要监控的引脚列表。模拟引脚的引脚编号前需要加上 **A**。
  required: false
  type: list
  keys:
    pin:
      description: 要使用的引脚编号。
      required: true
      type: list
      keys:
        name:
          description: 你希望监控的变量的名称。
          required: true
          type: string
        unit_of_measurement:
          description: 定义传感器的测量单位（如果有）。
          required: false
          type: string
        value_template:
          description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于从载荷中提取值。
          required: false
          type: template
monitored_variables:
  description: 暴露的变量列表。
  required: false
  type: list
  keys:
    variable:
      description: 要监控的变量的名称。
      required: true
      type: list
      keys:
        name:
          description: 在前端使用的名称。
          required: false
          type: string
        unit_of_measurement:
          description: 定义传感器的测量单位（如果有）。
          required: false
          type: string
        value_template:
          description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于从载荷中提取值。
          required: false
          type: template
{% endconfiguration %}

`monitored_variables` 数组中的变量必须在设备的响应中可用。作为起点，你可以使用其中一个示例草图（例如，带有以太网扩展板的 Arduino 的 [Ethernet](https://raw.githubusercontent.com/marcoschwartz/aREST/master/examples/Ethernet/Ethernet.ino)）。这些草图中有两个变量（`temperature` 和 `humidity`）可用，它们将作为端点。

访问其中一个端点（例如 `http://192.168.1.10/temperature`）将在 JSON 响应中返回该值。

```json
{"temperature": 23, "id": "sensor01", "name": "livingroom", "connected": true}
```

访问根路径将返回一个 JSON 响应，其中包含所有变量及其当前值，以及一些设备详细信息。

```json
{
   "variables" : {
      "temperature" : 23,
      "humidity" : 82
   },
   "id" : "sensor01",
   "name" : "livingroom",
   "connected" : true
}
```

`return_value` 在 JSON 响应中包含给定引脚的传感器数据（例如 `http://192.168.1.10/analog/2/` 或 `http://192.168.1.10/digital/7/`）。

```json
{"return_value": 34, "id": "sensor02", "name": "livingroom", "connected": true}
```

## 开关

`arest` 开关平台允许你切换运行 [aREST](https://github.com/marcoschwartz/aREST) RESTful 框架的设备（如带有以太网/Wi-Fi 连接的 Arduino 开发板、基于 ESP8266 的设备和 Raspberry Pi）的引脚。

要在你的安装中使用带有引脚的支持 aREST 的设备，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: arest
    resource: http://IP_ADDRESS
    pins:
      11:
        name: Fan
      13:
        name: Switch
        invert: true
```

如果你想使用自定义函数，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: arest
    resource: http://IP_ADDRESS
    name: Office
    functions:
      function1:
        name: Light Desk
```

{% configuration %}
resource:
  description: 暴露 aREST API 的设备的 IP 地址和协议方案，例如 `http://192.168.1.10`（末尾不带斜杠）
  required: true
  type: string
name:
  description: 允许你覆盖设备的名称。默认使用设备中的 *name*。
  required: false
  type: string
pins:
  description: 包含所有已使用引脚的数组。
  required: false
  type: map
  keys:
    name:
      description: 在前端使用的引脚名称。
      required: true
      type: string
    invert:
      description: 是否应反转开/关的逻辑。
      required: false
      type: boolean
      default: false
functions:
  description: 包含所有已使用函数的数组。
  required: false
  type: map
  keys:
    name:
      description: 在前端使用的名称。
      required: true
      type: string
{% endconfiguration %}

你仍然可以使用网页浏览器或命令行工具来切换引脚。使用 URL `http://192.168.1.10/digital/8/1` 将引脚 8 设置为高电平/开启，JSON 响应会给你反馈。

```json
{"message": "Pin D8 set to 1", "id": "sensor02", "name": "livingroom", "connected": true}
```
