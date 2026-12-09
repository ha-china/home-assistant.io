---
title: "MQTT 传感器"
description: "有关如何在 Home Assistant 中集成 MQTT 传感器的说明。"
ha_release: 0.7
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 传感器**{% term integration %}使用 MQTT 消息负载作为传感器的值。如果此 `state_topic` 中的消息以 *RETAIN* 标志发布，传感器将立即收到最后一次已知值的更新。否则，初始状态将未定义。

## 配置

{% include integrations/mqtt_config_methods.md item="sensor" platform="sensor" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Bedroom Temperature"
      state_topic: "home/bedroom/temperature"
```


{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的负载。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的负载。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`sensor.foobar`。在不带 `unique_id` 使用时，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除并重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 传感器的[类型/类别](/home-assistant/integrations/sensor/#device-class)，用于设置前端的图标。`device_class` 可以为 `null`。
  required: false
  type: device_class
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，您无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收负载的编码。设置为 `""` 可禁用对传入负载的解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。设置后，传感器的实体类别必须为 `diagnostic`。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
expire_after:
  description: 如果设置，则定义传感器状态在未更新的情况下经过多少秒后过期。过期后，传感器的状态将变为 `unavailable`。默认情况下，传感器的状态永不过期。请注意，当传感器的值以保留（retained）方式发送到 MQTT 代理时，Home Assistant 重启或重新加载时，MQTT 代理会重放最后发送的值。由于这可能导致传感器以已过期的状态变为可用，因此不建议在 MQTT 代理上保留传感器的状态负载。Home Assistant 会为您存储和恢复传感器的状态，并计算在状态变为不可用之前的剩余保留时间。
  required: false
  type: integer
  default: 0
force_update:
  description: 即使值未改变也发送更新事件。如果您希望在历史记录中有有意义的值图表，这会很有用。
  required: false
  type: boolean
  default: false
group:
  description: 成员传感器实体的唯一 ID 列表。如果该传感器实体表示一个传感器组，则设置此项。
  required: false
  type: list 
icon:
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上接收的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典负载并将其设置为传感器属性的 MQTT 主题。当在此主题上收到消息时，隐含对当前传感器状态的 `force_update`。
  required: false
  type: string
last_reset_value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 last_reset。设置 `last_reset_value_template` 时，`state_class` 选项必须为 `total`。可用变量：`entity_id`。`entity_id` 可用于引用实体的属性。"
  required: false
  type: template
name:
  description: MQTT 传感器的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
  default: MQTT Sensor
options:
  description: 允许的传感器状态值列表。不允许为空列表。传感器的 `device_class` 必须设置为 `enum`。`options` 选项不能与 `state_class` 或 `unit_of_measurement` 一起使用。
  required: false
  type: list
payload_available:
  description: 表示可用状态的负载。
  required: false
  type: string
  default: online
payload_not_available:
  description: 表示不可用状态的负载。
  required: false
  type: string
  default: offline
platform:
  description: 必须为 `sensor`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
suggested_display_precision:
  description: 传感器状态在四舍五入后应使用的小数位数。
  required: false
  type: integer
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
state_class:
  description: 传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。
  required: false
  type: string
state_topic:
  description: 用于接收传感器值的 MQTT 主题。如果设置了 `device_class`、`state_class`、`unit_of_measurement` 或 `suggested_display_precision`，且期望数值，则空值 `''` 将被忽略且不会更新状态，`'None'` 值会将传感器设置为 `unknown` 状态。如果使用 `value_template` 解析 JSON 负载，则 JSON 中的 `null` 值[将被渲染为](/home-assistant/docs/templating/where-to-use/#mqtt) `'None'`。请注意，`device_class` 可以为 `null`。
  required: true
  type: string
unique_id:
  description: "唯一标识此传感器的 ID。如果两个传感器具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时必需。"
  required: false
  type: string
unit_of_measurement:
  description: 定义传感器的测量单位（如果有）。设置 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。`unit_of_measurement` 可以为 `null`。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取值。如果模板抛出错误，将使用当前状态代替。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

## 示例

在本节中，您将找到一些展示如何使用此传感器的实际示例。

### 处理 Unix EPOCH 时间戳

下面的示例展示了 MQTT 传感器如何处理 Unix EPOCH 负载。

{% raw %}

通过 YAML 设置：

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "turned on"
      state_topic: "pump/timestamp_on"
      device_class: "timestamp"
      value_template: "{{ as_datetime(value) }}"
      unique_id: "hp_1231232_ts_on"
      device:
        name: "Heat pump"
        identifiers:
          - "hp_1231232"
```

{% endraw %}

或通过 MQTT 发现设置：

发现主题：`homeassistant/sensor/hp_1231232/config`

{% raw %}

```json
{
  "name": "turned on",
  "state_topic": "pump/timestamp_on",
  "device_class": "timestamp",
  "value_template": "{{ as_datetime(value) }}",
  "unique_id": "hp_1231232_ts_on",
  "device": {
    "name": "Heat pump",
    "identifiers": [
      "hp_1231232"
    ]
  }
}
```

{% endraw %}

要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。

负载主题：`pump/timestamp_on`
负载：`1707294116`

要手动设置传感器的状态：

```bash
mosquitto_pub -h 127.0.0.1 -p 1883 -u username -P some_password -t pump/timestamp_on -m '1707294116'
```

请确保使用您的 MQTT 代理的 IP 地址，并且用户凭据已正确设置。

`value_template` 会将 Unix EPOCH 时间戳渲染为正确的格式：`2024-02-07 08:21:56+00:00`。

### JSON 属性主题配置

下面的示例传感器展示了一个配置示例，它使用以下单独的主题和 JSON 结构来添加额外的属性。

主题：`home/sensor1/attributes`
 ```json
 {
    "ClientName": <string>,
    "IP": <string>,
    "MAC": <string>,
    "RSSI": <string>,
    "HostName": <string>,
    "ConnectedSSID": <string>
}
 ```
 它还使用了 `availability` 主题。

额外属性将显示在前端，也可以在[模板](/home-assistant/docs/templating/states/)中提取。例如，要从下面的传感器中提取 `ClientName` 属性，请使用类似以下的模板：{% raw %}`{{ state_attr('sensor.bs_rssi', 'ClientName') }}`{% endraw %}。

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "RSSI"
      state_topic: "home/sensor1/infojson"
      unit_of_measurement: "dBm"
      value_template: "{{ value_json.RSSI }}"
      availability:
        - topic: "home/sensor1/status"
      payload_available: "online"
      payload_not_available: "offline"
      json_attributes_topic: "home/sensor1/attributes"
```

### JSON 属性模板配置

下面的示例传感器展示了一个配置示例，它使用以下主题和带有模板的 JSON 结构来添加 `Timer1.Arm` 和 `Timer1.Time` 作为额外属性。

主题：`tele/sonoff/sensor`
```json
{
    "Timer1": {
        "Arm": <status>,
        "Time": <time>
    },
    "Timer2": {
        "Arm": <status>,
        "Time": <time>
    }
}
```
要改为仅添加 `Timer1.Arm` 作为额外属性，请将 `json_attributes_template` 更改为：{% raw %}`"{{ {'Arm': value_json.Timer1} | tojson }}"`{% endraw %}。

额外属性将显示在前端，也可以在[模板](/home-assistant/docs/templating/states/)中提取。例如，要从下面的传感器中提取 `Arm` 属性，请使用类似以下的模板：{% raw %}`{{ state_attr('sensor.timer1', 'Arm') }}`{% endraw %}。

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Timer 1"
      state_topic: "tele/sonoff/sensor"
      value_template: "{{ value_json.Timer1.Arm }}"
      json_attributes_topic: "tele/sonoff/sensor"
      json_attributes_template: "{{ value_json.Timer1 | tojson }}"

    - name: "Timer 2"
      state_topic: "tele/sonoff/sensor"
      value_template: "{{ value_json.Timer2.Arm }}"
      json_attributes_topic: "tele/sonoff/sensor"
      json_attributes_template: "{{ value_json.Timer2 | tojson }}"
```

{% warning %}
如果 `json_attributes_topic` 和 `state_topic` 共享同一个主题，则状态更新只会发生一次，除非状态更新没有改变状态，或者 `force_update` 设置为 `true`。

不建议设置带有包含每次更新都会变化的值（如时间戳）的额外状态属性的 MQTT 传感器，也不建议启用 `force_update` 选项，因为这会触发每次更新的状态写入。这可能会对系统整体性能产生严重影响。更好的选择是创建单独的传感器。
{% endwarning %}

### 在模板中使用 `entity_id`

下面的示例展示了如何在模板中实现一个简单的滤波器，它通过将新值的 90% 与前一个值的 10% 相加来计算数值。

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Temp 1"
      state_topic: "sensor/temperature"
      value_template: |-
        {% if states(entity_id) == None %}
          {{ value | round(2) }}
        {% else %}
          {{ value | round(2) * 0.9 + states(entity_id) * 0.1 }}
        {% endif %}
```

### Owntracks 电池电量传感器

如果您正在使用 [OwnTracks](/home-assistant/integrations/owntracks) 并启用了电池电量报告，那么您可以使用 MQTT 传感器来跟踪您的电池。来自 OwnTracks 的常规 MQTT 消息如下所示：

主题：`owntracks/tablet/tablet`
```json
{
    "_type": "location",
    "lon": 7.21,
    "t": "u",
    "batt": 92,
    "tst": 144995643,
    "tid": "ta",
    "acc": 27,
    "lat": 46.12
} 
```

因此，诀窍在于从负载中提取电池电量。

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Battery Tablet"
      state_topic: "owntracks/tablet/tablet"
      unit_of_measurement: "%"
      value_template: "{{ value_json.batt }}"
```

### 温度和湿度传感器

如果您正在使用 DHT 传感器和 NodeMCU 开发板（esp8266），您可以使用 MQTT 传感器获取温度和湿度。代码示例可以在[这里](https://github.com/mertenats/open-home-automation/tree/master/ha_mqtt_sensor_dht22)找到。来自此示例的常规 MQTT 消息如下所示：

主题：`office/sensor1`
```json
  {
    "temperature": 23.20,
    "humidity": 43.70
  }
```

然后使用此配置示例从负载中提取数据：

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Temperature"
      state_topic: "office/sensor1"
      suggested_display_precision: 1
      unit_of_measurement: "°C"
      value_template: "{{ value_json.temperature }}"
    - name: "Humidity"
      state_topic: "office/sensor1"
      unit_of_measurement: "%"
      value_template: "{{ value_json.humidity }}"
```

### 从带有 ESPEasy 的设备获取传感器值

假设您已使用 [ESPEasy](https://github.com/letscontrolit/ESPEasy) 刷写了您的 ESP8266 设备。在"Config"下为您的设备设置一个名称（"Unit Name:"）（此处为"bathroom"）。存在一个使用"OpenHAB MQTT"协议的 MQTT"Controller"，并且条目（"Controller Subscribe:"和"Controller Publish:"）已根据您的需求进行了调整。在此示例中，主题以"home"为前缀。在为 {% term "`configuration.yaml`" %} 文件编写条目时，请记住 ESPEasy 的默认主题以 `/` 开头且仅包含名称。

- **Controller Subscribe**：`home/%sysname%/#`（而不是 `/%sysname%/#`）
- **Controller Publish**：`home/%sysname%/%tskname%/%valname%`（而不是 `/%sysname%/%tskname%/%valname%`）

此外，在"Devices"选项卡中添加一个名为"analog"且值为"brightness"的传感器。

一旦设备上线，您将获得传感器的状态。

```bash
home/bathroom/status Connected
...
home/bathroom/analog/brightness 290.00
```

配置将如下例所示：

```yaml
# Example configuration.yaml entry
mqtt:
  sensor:
    - name: "Brightness"
      state_topic: "home/bathroom/analog/brightness"
```
