---
title: "RESTful 传感器"
description: 如何将 REST 传感器集成到 Home Assistant 中的说明。
ha_release: 0.7.4
ha_iot_class: Local Polling
ha_domain: rest
---

**RESTful 传感器**{% term integration "integration 集成" %}会消费由设备、应用程序或 Web 服务的 [RESTful API](https://en.wikipedia.org/wiki/Representational_state_transfer) 暴露的指定端点。该传感器支持 GET 和 POST 请求。

_提示：_ 如果您想使用相同的端点创建多个 `sensors`，请参考 [RESTful](/home-assistant/integrations/rest) 的配置说明。

要启用此传感器，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下行以进行 GET 请求：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
```

或进行 POST 请求：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
    method: POST
    payload: '{ "device" : "heater" }'
```

或基于模板的请求：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rest
    resource_template: http://IP_ADDRESS/{{ now().strftime('%Y-%m-%d') }}
    headers:
      Authorization: >
        Bearer {{ states("input_text.my_access_token") }}
    params:
      start_date: >
        {{ (now() - timedelta(days = 1)).strftime('%Y-%m-%d') }}
```

{% configuration %}
authentication:
  description:  HTTP 认证的类型。`basic` 或 `digest`。
  required: false
  type: string
availability:
  description: 定义一个模板，用于判断实体状态是否可用。
  required: false
  type: template
device_class:
  description: 设置[设备类别](/home-assistant/integrations/sensor#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
encoding:
  description: 当共享数据的头部未提供编码时使用的字符编码。
  required: false
  type: string
  default: UTF-8
force_update:
  description: 即使值未改变也发送更新事件。如果您想在历史记录中拥有有意义的数值图表，这会很有用。
  required: false
  type: boolean
  default: false
headers:
  description: 请求的头部信息。
  required: false
  type: [template, list]
icon:
  description: 为 REST 传感器的图标定义一个模板。
  required: false
  type: template
json_attributes:
  description: "用于从 JSON 字典结果中提取值并将其设置为传感器属性（attribute）的键列表。如果端点返回带有 `text/xml`、`application/xml` 或 `application/xhtml+xml` 内容类型的 XML，它将根据此[规范](https://www.xml.com/pub/a/2006/05/31/converting-between-xml-and-json.html)自动转换为 JSON"
  required: false
  type: [string, list]
json_attributes_path:
  description: 一个 [JSONPath](https://goessner.net/articles/JsonPath/)，引用 `json_attributes` 在 JSON 内容中的位置。
  required: false
  type: string
method:
  description: 请求的方法。`POST` 或 `GET`。
  required: false
  type: string
  default: GET
name:
  description: 为 REST 传感器的名称定义一个模板。
  required: false
  type: template
  default: REST Sensor
params:
  description: 请求的查询参数。
  required: false
  type: [template, list]  
password:
  description: 访问 REST 端点的密码。
  required: false
  type: string
payload:
  description: 随 POST 请求发送的有效载荷。取决于服务，但通常以 JSON 形式构成。
  required: false
  type: string
picture:
  description: 为 REST 传感器的实体图片定义一个模板。
  required: false
  type: template
resource:
  description: 包含该值的资源或端点。
  required: true
  type: string
resource_template:
  description: 包含该值的资源或端点，支持模板。
  required: true
  type: template
scan_interval:
  description: 调用 REST 端点的频率（以秒为单位）。
  required: false
  type: integer
  default: 30
state_class:
  description: 传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。
  required: false
  type: string
timeout:
  description: 定义等待端点数据的最长时间（以秒为单位），超过此时间后传感器将被标记为 `unavailable`。
  required: false
  type: integer
  default: 10
unique_id:
  description: 唯一标识此实体的 ID。这允许从 Web 界面更改 `name`、`icon` 和 `entity_id`。
  required: false
  type: string
unit_of_measurement:
  description: 定义传感器的测量单位（如果有）。设置 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
  required: false
  type: string
username:
  description: 访问 REST 端点的用户名。
  required: false
  type: string
value_template:
  description: "定义一个用于提取值的[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)。"
  required: false
  type: template
verify_ssl:
  description: 验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请使用 `resource` 或 `resource_template` 之一。
{% endimportant %}

`curl` 可以帮助您确定想要在 Home Assistant 前端中显示的变量。下面的示例展示了一个运行 [aREST](https://arest.io/) 的设备的 JSON 响应。

```bash
$ curl -X GET http://192.168.1.31/temperature/
{"temperature": 77, "id": "sensor02", "name": "livingroom", "connected": true}
```

响应应为一个字典，或一个以字典作为第 0 个元素的列表。

{% include integrations/using_templates.md %}

## 数据更新

RESTful 传感器默认每 30 秒{% term polling "polling 轮询" %}一次配置的端点。要更改轮询频率，请将 `scan_interval` 选项设置为不同的值（以秒为单位）。

如果您想手动刷新传感器，例如从自动化（automation）或脚本（script）中，请调用 [`homeassistant.update_entity` 动作](/home-assistant/integrations/homeassistant/#action-update-entity)并将目标设为该传感器。这会在正常轮询计划之外立即触发对端点的请求。

`force_update` 选项改变的是状态更新的发布方式，而不是端点被轮询的频率。启用 `force_update` 后，传感器仍按配置的间隔轮询，但每次轮询都会发出状态改变事件，即使返回的值没有变化。这对于依赖状态改变事件的长期统计和历史图表非常有用。

## 示例

在本节中，您可以找到一些如何使用此传感器的实际示例。

### 外部 IP 地址

您可以使用 [ipify](https://www.ipify.org) 服务查找您的外部 IP 地址，同时支持 IPv4 和 IPv6。

```yaml
sensor:
  - platform: rest
    name: "External IP"
    resource: "https://api.ipify.org/?format=json"
    value_template: "{{ value_json.ip }}"

  - platform: rest
    name: "External IPv6"
    resource: "https://api6.ipify.org/?format=json"
    value_template: "{{ value_json.ip }}"
```

### 来自本地 Glances 实例的单个值

[glances](/home-assistant/integrations/glances) 传感器对所有暴露的值执行完全相同的操作。

```yaml
sensor:
  - platform: rest
    resource: http://IP_ADRRESS:61208/api/2/mem/used
    name: Used mem
    value_template: "{{ value_json.used| multiply(0.000000954) | round(0) }}"
    unit_of_measurement: MB
```

### 来自另一个 Home Assistant 实例的值

Home Assistant [API](/home-assistant/developers/rest_api/) 暴露您所连接传感器的数据。如果您运行了多个未相互连接的 Home Assistant 实例，您仍然可以从它们获取信息。

如果 resource 变量中的 Home Assistant 实例受 API 密码保护，您可以在资源 URL 后附加 `?api_password=YOUR_PASSWORD` 进行身份验证，或使用 `headers:`。

```yaml
sensor:
  - platform: rest
    resource: http://IP_ADDRESS:8123/api/states/sensor.weather_temperature
    name: Temperature
    value_template: "{{ value_json.state }}"
    unit_of_measurement: "°C"
```

### 访问受 HTTP 认证保护的端点

REST 传感器支持 HTTP 认证和自定义头部。

```yaml
sensor:
  - platform: rest
    resource: http://IP_ADDRESS:5000/sensor
    username: ha1
    password: test1
    authentication: basic
    headers:
      User-Agent: Home Assistant
      Content-Type: application/json
```

头部将包含所有相关细节。这也使您能够访问受令牌保护的端点。

```bash
Content-Length: 1024
Host: IP_ADDRESS1:5000
Authorization: Basic aGExOnRlc3Qx
Accept-Encoding: identity
Content-Type: application/json
User-Agent: Home Assistant
```

如果您访问的资源受 `Authorization` 头部中的 `Bearer` 令牌保护，您可以将令牌放在传感器配置的 header 字段中（不推荐），或将令牌存储在您的 [`secrets.yaml`](/home-assistant/docs/configuration/secrets/) 文件中。在后一种情况下，请确保在 `secrets` 文件中包含 `Bearer` 一词。

```yaml
sensor:
  - platform: rest
    resource: http://IP_ADDRESS:5000/sensor
    headers:
      Authorization: !secret my_sensor_secret_token
```

`secrets.yaml` 文件的示例条目：

```yaml
my_sensor_secret_token: Bearer gh_DHQIXKVf6Pr4H8Yqz8uhApk_mnV6Zje6Pr4H8Yqz8A8nCxz6SBghQdS51
```

### 使用 GitHub 获取 Home Assistant 的最新版本

此示例从 GitHub 获取最新的 Home Assistant 版本信息。

```yaml
sensor:
  - platform: rest
    resource: https://api.github.com/repos/home-assistant/home-assistant/releases/latest
    username: YOUR_GITHUB_USERNAME
    password: YOUR_GITHUB_ACCESS_TOKEN
    authentication: basic
    value_template: "{{ value_json.tag_name }}"
    headers:
      Accept: application/vnd.github.v3+json
      Content-Type: application/json
      User-Agent: Home Assistant REST sensor
```

### 获取多个 JSON 属性并将其呈现为值

{% note %}
下面的大多数示例使用 `rest:` 配置格式，它属于 [RESTful 集成](/home-assistant/integrations/rest)。RESTful 集成允许从单个 HTTP 端点定义多个传感器，从而减少对同一服务的请求数量。如果您只需要从一个端点获取单个传感器，请使用上面示例中展示的 `sensor` 平台配置。
{% endnote %}

[JSON Test](https://www.jsontest.com/) 从 [http://date.jsontest.com/](http://date.jsontest.com/) 返回当前时间、日期和自纪元以来的毫秒数。

```yaml
rest:
  - resource: "http://date.jsontest.com/"
    sensor:
      - name: "Time"
        value_template: "{{ value_json.time }}"

      - name: "Date"
        value_template: "{{ value_json.date }}"

      - name: "Milliseconds"
        value_template: "{{ value_json.milliseconds_since_epoch }}"
```

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) 提供用于测试的示例 JSON 数据。在下面的示例中，JSONPath 定位 JSON 文档中的属性。[JSONPath Online Evaluator](https://jsonpath.com/) 提供了一个测试您的 JSONPath 的工具。如果端点返回 XML，它将使用 `xmltodict` 转换为 JSON，然后再搜索属性。您可能会发现这个 [XML to JSON Converter](https://xmlable.com/json/) 有助于测试您的 XML 如何转换为 JSON。

```yaml
sensor:
  - platform: rest
    name: JSON users
    json_attributes_path: "$.[0].address"
    json_attributes:
      - street
      - suite
      - city
      - zipcode
    resource: https://jsonplaceholder.typicode.com/users
    value_template: "{{ value_json[0].name }}"
```

此示例从 [OpenWeatherMap](https://openweathermap.org/) 获取天气报告，将结果数据映射到 RESTful 传感器的属性中，然后创建一组[模板](/home-assistant/integrations/template)传感器来监控这些属性并以可用的形式呈现这些值。

```yaml
rest:
  - resource: "https://api.openweathermap.org/data/2.5/weather?zip=80302,us&APPID=VERYSECRETAPIKEY"
    sensor:
      - name: "Report"
        value_template: "{{ value_json['weather'][0]['description'].title() }}"
        picture: "{{ 'https://openweathermap.org/img/w/' + value_json['weather'][0]['icon'].lower() + '.png' }}"

      - name: "Outside temp"
        value_template: "{{ value_json['main']['temp'] - 273.15 }}"
        unit_of_measurement: "°C"

      - name: "Outside pressure"
        value_template: "{{ value_json['main']['pressure'] }}"
        unit_of_measurement: "hP"

      - name: "Outside humidity"
        value_template: "{{ value_json['main']['humidity'] }}"
        unit_of_measurement: "%"
```

此配置展示了如何从字典中提取多个值。这种方法可以避免对 REST 服务造成过多请求，因为结果只请求一次。通过这一次请求，可以使用模板传感器创建多个传感器。

{% raw %}

```json
{
    "bedroom1": {
        "temperature": 15.79,
        "humidity": 55.78,
        "battery": 5.26,
        "timestamp": "2019-02-27T22:21:37Z"
    },
    "bedroom2": {
        "temperature": 18.99,
        "humidity": 49.81,
        "battery": 5.08,
        "timestamp": "2019-02-27T22:23:44Z"
    },
    "bedroom3": {
        "temperature": 18.58,
        "humidity": 47.95,
        "battery": 5.15,
        "timestamp": "2019-02-27T22:21:22Z"
    }
}
```

{% endraw %}

```yaml
rest:
    resource: "http://<address_to_rest_service>"
    sensor:
      - name: "Bedroom1 Temperature"
        value_template: "{{ value_json['bedroom1']['temperature'] }}"
        device_class: temperature
        unit_of_measurement: "°C"
      - name: "Bedroom1 Humidity"
        value_template: "{{ value_json['bedroom1']['humidity'] }}"
        device_class: humidity
        unit_of_measurement: "%"
      - name: "Bedroom1 Battery"
        value_template: "{{ value_json['bedroom1']['battery'] }}"
        device_class: battery
        unit_of_measurement: "V"
      - name: "Bedroom2 Temperature"
        value_template: "{{ value_json['bedroom2']['temperature'] }}"
        device_class: temperature
        unit_of_measurement: "°C"
```

下面的示例展示了如何从 Steamist Steambath Wi-Fi 接口的 XML 文件中的字典提取多个值。这些值用于创建多个传感器，而无需多次轮询端点。

```yaml
rest:
  # Steam Controller
  - resource: "http://192.168.1.105/status.xml"
    scan_interval: 15
  
    sensor:
      - name: "Steam Temp"
        value_template: "{{ value_json['response']['temp0'] | regex_findall_index('([0-9]+)XF') }}"
        unit_of_measurement: "°F"

       steam_time_remaining:
      - name: "Steam Time Remaining"
        value_template: "{{ value_json['response']['time0'] }}"
        unit_of_measurement: "minutes"

rest_command:  
  set_steam_led:
    url: http://192.168.1.105/leds.cgi?led={{ led }}
```

作为参考，上面示例中所示端点的 XML 内容如下：

```xml
<?xml version="1.0" encoding="utf-8"?>

 <response>
 	<scan>0</scan>
	<ver>12556</ver>
	<count>48</count>
	<ssid>alexander</ssid>
	<bss>
		<valid>0</valid>
		<name>0</name>
		<privacy>0</privacy>
		<wlan>0</wlan>
		<strength>0</strength>
	</bss>
	<led0>0</led0>
	<led1>0</led1>
	<led2>0</led2>
	<led3>0</led3>
	<led4>0</led4>
	<led5>0</led5>
	<led6>0</led6>
	<led7>0</led7>
	<btn0>up</btn0>
	<btn1>up</btn1>
	<btn2>up</btn2>
	<btn3>up</btn3>
	<pot0>0</pot0>
	<usr0>0</usr0>
	<temp0>0x73XF0x73XF</temp0>
	<time0> 0</time0>
 </response>
```
