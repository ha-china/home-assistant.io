---
title: "RESTful 二元传感器"
description: "如何将 REST 二元传感器集成到 Home Assistant 的说明。"
ha_release: "0.10"
ha_iot_class: Local Polling
ha_domain: rest
---

**RESTful 二元传感器**{% term integration %} 集成会消费由设备、应用程序或 Web 服务的 [RESTful API](https://en.wikipedia.org/wiki/Representational_state_transfer) 暴露的指定端点。
该二元传感器支持 GET 和 POST 请求。

_提示：_ 如果您想使用相同的端点创建多个 `sensors`，请参考 [RESTful](/home-assistant/integrations/rest) 的配置说明。

如果端点返回以下配对值之一：`0`/`1`、`"0"`/`"1"`、`FALSE`/`TRUE`、`false`/`true`、`off`/`on` 或 `closed`/`open`，则可以直接使用。如果返回值不同，请使用[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)。
如果端点返回 `text/xml`、`application/xml` 或 `application/xhtml+xml` 内容类型的 XML，它将根据此[规范](https://www.xml.com/pub/a/2006/05/31/converting-between-xml-and-json.html)自动转换为 JSON。

```json
{
    "name": "Binary sensor",
    "state": {
        "open": "true",
        "timestamp": "2016-06-20 15:42:52.926733"
    }
}
```

## 配置

要启用此传感器，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下行以进行 GET 请求：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
```

或进行 POST 请求：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
    method: POST
```

或基于模板的请求：


```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: rest
    resource_template: "http://IP_ADDRESS/{{ now().strftime('%Y-%m-%d') }}"
```


{% configuration %}
resource:
  description: 包含该值的资源或端点。
  required: true
  type: string
  default: string
resource_template:
  description: 包含该值的资源或端点，支持模板。
  required: false
  type: template
method:
  description: 请求的方法。
  required: false
  type: string
  default: GET
name:
  description: REST 二元传感器的名称。
  required: false
  type: template
  default: REST Binary Sensor
icon:
  description: 为实体的图标定义一个模板。
  required: false
  type: template
picture:
  description: 为实体的实体图片定义一个模板。
  required: false
  type: template
availability:
  description: 定义实体状态是否可用的模板。
  required: false
  type: template
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
value_template:
  description: >
    定义一个用于提取该值的[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)。
  required: false
  type: template
payload:
  description: 随 POST 请求一起发送的有效载荷。通常以字典形式构成。
  required: false
  type: string
unique_id:
  description: 唯一标识此实体的 ID。这允许从 Web 界面更改 `name`、`icon` 和 `entity_id`。
  required: false
  type: string
verify_ssl:
  description: 验证端点的证书。
  required: false
  type: boolean
  default: true
timeout:
  description: 定义等待端点数据的最长时间。
  required: false
  type: integer
  default: 10
authentication:
  description: "HTTP 认证的类型。`basic` 或 `digest`。"
  required: false
  type: string
username:
  description: 访问 REST 端点的用户名。
  required: false
  type: string
password:
  description: 访问 REST 端点的密码。
  required: false
  type: string
headers:
  description: 请求的标头。
  required: false
  type: [list, template]
params:
  description: 请求的查询参数。
  required: false
  type: [list, template]
{% endconfiguration %}

{% include integrations/using_templates.md %}

## 示例

在本节中，您可以找到一些如何使用此传感器的实际示例。

### aREST 传感器

无需使用 [aREST](/home-assistant/integrations/arest#binary-sensor) 二元传感器，您可以直接使用 REST 二元传感器获取支持 aREST 的设备的值。


```yaml
binary_sensor:
  - platform: rest
    resource: http://192.168.0.5/digital/9
    method: GET
    name: Light
    device_class: light
    value_template: '{{ value_json.return_value }}'
```


### 访问受 HTTP 认证保护的端点

REST 传感器支持 HTTP 认证以及启用模板的自定义标头。


```yaml
binary_sensor:
  - platform: rest
    resource: http://IP_ADDRESS:5000/binary_sensor
    username: ha1
    password: test1
    authentication: basic
    headers:
      User-Agent: Home Assistant
      Content-Type: application/json
      X-Custom-Header: '{{ states("input_text.the_custom_header") }}'
```


标头将包含所有相关细节。这也使您能够访问受令牌保护的端点。

```bash
Content-Length: 1024
Host: IP_ADDRESS1:5000
Authorization: Basic aGExOnRlc3Qx
Accept-Encoding: identity
Content-Type: application/json
User-Agent: Home Assistant
```
